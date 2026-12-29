import { chromium } from 'playwright'
import { archive, play } from '../game.mjs'
import { gameDay, gameLink } from '../public/rules.mjs'

import { localOnly, origin } from './support.mjs'

const date = gameDay()
const viewport = { width: 320, height: 640 }
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const report = { origin, date, viewport, rounds: 0, states: 0, problems: [], totals: {}, worst: {} }

// Measure the unmodified, settled viewport after the game's own scroll/focus handling.
// No test scrollIntoView, viewport resize, restored progress or synthetic scroll reset.
async function measure({ selected, photo }) {
  const $ = (sel) => document.querySelector(sel)
  const all = (sel) => [...document.querySelectorAll(sel)]
  const avatar = $('.avatar')
  const img = $('.avatar img')
  const choices = all('.finalists label')
  const submit = $('#guess button[type=submit]')
  await Promise.all([document.fonts.ready, img?.decode().catch(() => null)])
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  const box = (node) => node.getBoundingClientRect()
  const visible = (node) =>
    node.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
    box(node).width &&
    box(node).height
  const v = visualViewport
  const head = box($('header'))
  const top = head.top <= v.offsetTop + 1 ? Math.max(v.offsetTop, head.bottom) : v.offsetTop
  const bottom = v.offsetTop + v.height
  const problems = new Set()
  const issue = (message) => problems.add(message)
  const round = (n) => Math.round(n * 10) / 10
  if (v.width !== 320 || v.height !== 640) issue('viewport')
  if (!img?.naturalWidth || !img.src.endsWith('/' + photo) || !visible(img)) issue('photo')
  if (choices.length !== 3 || all('.finalists input').length !== 3) issue('count')
  if (
    selected < 0
      ? !submit.disabled || $('.finalists :checked')
      : submit.disabled ||
        !choices[selected].querySelector(':checked') ||
        submit.innerText.trim() !== 'Confirm ' + choices[selected].querySelector('span').innerText.trim()
  )
    issue('selection')
  const targets = {
    avatar,
    ...Object.fromEntries(choices.map((c, i) => ['ABC'[i], c])),
    confirm: submit,
  }
  for (const [id, el] of Object.entries(targets)) {
    const r = box(el)
    if (!visible(el)) issue(id + '.hidden')
    if (r.top < top - 0.5) issue(id + '.top')
    if (r.bottom > bottom + 0.5) issue(id + '.bottom')
    if (r.left < v.offsetLeft - 0.5 || r.right > v.offsetLeft + v.width + 0.5) issue(id + '.side')
    // Probe the central axis near both edges too, so overlays on the sticky UI are caught.
    for (const y of [r.top + 3, (r.top + r.bottom) / 2, r.bottom - 3]) {
      if (y < top || y >= bottom) continue
      const hit = document.elementFromPoint(r.x + r.width / 2, y)
      if (!el.contains(hit)) issue(id + '.covered')
    }
  }
  const a = box(avatar)
  const cx = a.x + a.width / 2,
    cy = a.y + a.height / 2
  const controls = all(
    '.hidden-name,.profile-tools :is(button,a),.game :is(button,a),.finalists label',
  ).filter(visible)
  for (const c of controls) {
    const b = box(c)
    const d = Math.hypot(Math.max(b.left - cx, 0, cx - b.right), Math.max(b.top - cy, 0, cy - b.bottom))
    if (d < a.width / 2 - 0.5) issue('avatar.overlap.' + (c.className || c.tagName))
  }
  const intersects = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5
  for (const [i, c] of controls.entries())
    for (const other of controls.slice(i + 1))
      if (intersects(box(c), box(other)))
        issue('buttons.overlap.' + (c.className || c.tagName) + '+' + (other.className || other.tagName))
  // The ticket edge notches and miniature ferry cross their immediate boxes intentionally.
  // Test their outer sheet plus actual text and buttons instead of counting the ornaments.
  for (const node of all(
    'html,body,.mast,nav,main,.profile,.profile-tools,.profile-tools button,.intro,.headline,.game,.leaf:not([hidden]),#clue-4,.path-head>span,.punches button,fieldset,legend,.picked,.finalists,.finalists label,.finalists label span,.actions,.ts-button,.ways,.history,.job,.education .jobs',
  )) {
    if (!visible(node) || !node.clientWidth) continue
    const key = node.id || node.classList[0] || node.tagName
    if (node.scrollWidth > node.clientWidth + 1) issue(key + '.spillX')
    if (
      node.matches('button,legend,.picked,.finalists label,.finalists label span,.headline,#clue-4') &&
      node.scrollHeight > node.clientHeight + 1
    )
      issue(key + '.spillY')
    const r = box(node)
    if (r.left < -0.5 || r.right > v.width + 0.5) issue(key + '.side')
  }
  return {
    issues: [...problems],
    y: scrollY,
    top: round(top),
    avatar: round(a.top),
    last: round(box(choices[2]).bottom),
    confirm: round(box(submit).bottom),
    room: round(bottom - box(submit).bottom),
    gap: round(a.top - top),
  }
}

async function run(mode) {
  for (const day of archive(date, mode)) {
    const page = await browser.newPage({
      viewport,
      screen: viewport,
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    const errors = []
    const failures = {}
    try {
      page.setDefaultTimeout(5000)
      await localOnly(page, errors)
      page.on('pageerror', (e) => errors.push(e.message))
      const photo = play(day, Array(5).fill(null), date, mode).profile.photo
      const response = await page.goto(origin + gameLink(mode, day))
      if (!response.ok()) throw Error('HTTP ' + response.status())
      for (let i = 1; i <= 5; i++) {
        await page.getByText('Clue ' + i + ' of 5', { exact: true }).waitFor()
        if (i < 5) await page.locator('#pass').tap()
      }
      for (let i = -1; i < 3; i++) {
        if (i >= 0) await page.locator('.finalists label').nth(i).tap()
        const phase = i < 0 ? 'initial' : 'ABC'[i]
        const { issues, ...stats } = await page.evaluate(measure, { selected: i, photo })
        if (issues.length) failures[phase] = { issues, ...stats }
        report.states++
        const bucket = i < 0 ? 'initial' : 'selected'
        const counts = (report.totals[bucket] ??= { states: 0, failed: 0 })
        counts.states++
        if (issues.length) counts.failed++
        for (const issue of issues) counts[issue] = (counts[issue] || 0) + 1
        for (const key of ['room', 'gap']) {
          const label = bucket + '_' + key
          if (!report.worst[label] || stats[key] < report.worst[label][key])
            report.worst[label] = { mode, day, phase, ...stats }
        }
      }
      report.rounds++
    } catch (e) {
      errors.push(e.message.split('\n').slice(0, 3).join(' '))
    } finally {
      await page.close()
    }
    if (Object.keys(failures).length || errors.length) {
      report.problems.push({ mode, day, ...failures, ...(errors.length ? { errors } : {}) })
      if (report.problems.length <= 3) console.error('Issue', JSON.stringify(report.problems.at(-1)))
    }
    if (errors.length && !report.states) throw Error(errors.join(', '))
  }
}
try {
  await Promise.all(['finance', 'famous'].map(run))
} finally {
  await browser.close()
  if (report.problems.length || report.rounds !== 60 || report.states !== 240) {
    console.error(JSON.stringify({ ...report, problems: report.problems.length }))
    process.exitCode = 1
  } else {
    console.log(
      'Checked 60 fresh 320 × 640 rounds and 180 selections, with the portrait, all three choices and confirmation fully visible.',
    )
    console.log(
      'Smallest bottom clearance:',
      Math.min(report.worst.initial_room.room, report.worst.selected_room.room),
      'px. Smallest header clearance:',
      Math.min(report.worst.initial_gap.gap, report.worst.selected_gap.gap),
      'px.',
    )
  }
}
