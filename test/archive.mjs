import { chromium } from 'playwright'
import { archive, play } from '../game.mjs'
import { gameDay, gameLink } from '../public/rules.mjs'
import { marks, markFile } from '../public/marks.mjs'
import portraits from '../content/portraits.mjs'
import { localOnly, origin as root } from './support.mjs'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const mode = process.env.EDITION || 'finance'
const errors = []
const seen = new Set()
async function checkMarks(page) {
  const entries = await page.locator('.affiliations a, .history .position').evaluateAll((rows) =>
    rows.map((row) => {
      const compact = row.matches('a')
      const label = compact ? 'span:not(.org-mark)' : row.closest('.education') ? 'h3' : '.employer, .org'
      const symbol = row.querySelector(':scope > .org-mark')
      return [row.querySelector(label).textContent, compact, symbol.getAttribute('src'), symbol.tagName]
    }),
  )
  const visible = new Set()
  for (const [org, compact, src, tag] of entries) {
    const file = markFile(org, compact)
    assert.equal(tag.toLowerCase(), file ? 'img' : 'span', org)
    assert.equal(src, file ? '/assets/marks/' + file : null, org)
    if (file) {
      seen.add(file)
      visible.add(file)
    }
  }
  const text = await page.locator('.mark-notices').allTextContents()
  for (const [file, credit] of [
    ['citigroup.png', 'Citigroup Inc.'],
    ['jpmorgan-chase.png', 'JPMorgan Chase Bank, N.A.'],
    ['fidelity-investments.png', 'Prodbot'],
  ])
    assert.equal(text.join('').includes(credit), visible.has(file), file)
  if (visible.has('fidelity-investments.png'))
    assert.deepEqual(await page.locator('.mark-notices a[href^="https:"]').evaluateAll((links) => links.map((a) => a.href)), [
      'https://commons.wikimedia.org/wiki/File:Fidelity_Logo.jpg',
      'https://creativecommons.org/licenses/by-sa/4.0/',
    ])
}
async function checkCredit(page, file) {
  const dialog = page.locator('dialog[open]')
  const link = dialog.locator('a.photo-credit')
  await link.waitFor()
  assert.equal(await link.getAttribute('href'), '/credits/' + file)
  assert.equal(await link.getAttribute('target'), '_blank')
}

async function checkActions(container) {
  const destination = container.locator('.destination')
  const inProfile = await container.evaluate(node => node.matches('.profile'))
  if (mode === 'finance' && inProfile) {
    assert.equal(await destination.getAttribute('href'), 'https://www.linkedin.com/')
    assert.equal(await destination.getAttribute('target'), '_blank')
    assert.match(await destination.getAttribute('rel'), /\bnoreferrer\b/)
  } else assert.equal(await destination.count(), 0)
  assert.ok(await container.locator('[data-copy-name]').isVisible())
  assert.equal(await container.locator('[data-name-field][hidden]').count(), 1)
}

try {
  const page = await browser.newPage({
    viewport: { width: 320, height: 720 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  await localOnly(page, errors)
  page.setDefaultTimeout(5000)
  page.on('pageerror', (e) => errors.push(e.message))
  for (const { file, title, author, license, changes, url, licenseUrl, originalUrl } of Object.values(
    portraits,
  )) {
    const response = await page.goto(root + '/credits/' + file)
    assert.equal(response.status(), 200)
    const text = await page.locator('main').innerText()
    for (const value of [title, author, license, changes])
      assert.ok(text.includes(value), file + ': ' + value)
    const links = await page
      .locator('main a[href^="https:"]')
      .evaluateAll((items) => items.map((a) => a.getAttribute('href')))
    for (const target of [url, licenseUrl, originalUrl].filter(Boolean))
      assert.ok(links.includes(target), target)
    assert.equal(await page.locator('.credit-portrait').getAttribute('src'), '/assets/portraits/' + file)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file)
  }
  const dates = archive(gameDay(), mode)
  let total = 0
  for (const day of dates) {
    const { answer, clues, profile } = play(day, Array(5).fill(null), gameDay(), mode)
    const education = [clues[0], ...profile.earlierEducation].map(({ org, title, year, period }) => [
      org,
      title,
      period || year,
    ])
    const res = await page.goto(root + gameLink(mode, day))
    assert.equal(res.status(), 200)
    for (let i = 0; i < 5; i++) {
      await page.getByText('Clue ' + (i + 1) + ' of 5', { exact: true }).waitFor()
      assert.equal(await page.locator('.milestone').count(), i + 1)
      assert.equal(await page.locator('.leaf').count(), i + 1)
      assert.ok(await page.locator('.leaf a').evaluateAll(links => links.every(a =>
         document.getElementById(a.hash.slice(1))?.getBoundingClientRect().width > 0)))
      assert.equal(await page.locator('.milestone.newest').getAttribute('id'), 'step-' + i)
      const schools = await page
        .locator('.education .position')
        .evaluateAll((rows) =>
          rows.map((row) => ['h3', '.org', '.period'].map((part) => row.querySelector(part).textContent)),
        )
      assert.deepEqual(schools, education)
      assert.equal(await page.locator('.experience .milestone').count(), i)
      const state = play(day, Array(i).fill(null), gameDay(), mode)
      assert.equal(await page.locator('.destination, [data-copy-name], a[href*="linkedin.com"]').count(), 0)
      assert.equal(
        await page
          .locator('.audience, .logo, img[src*="/covers/"], img[src*="/marks/"]:not(.org-mark)')
          .count(),
        0,
      )
      assert.equal(
        await page.locator('.history .org-mark[aria-hidden="true"]:visible').count(),
        education.length + state.profile.experience.length,
      )
      assert.equal(await page.locator('.org-mark text').count(), 0)
      await checkMarks(page)
      // The compact final cover moves the detail into the Profile info dialog.
      if (i >= 1 && i < 4) {
        const brief = page.locator('.phone-brief')
        assert.ok(await brief.isVisible())
        assert.ok((await brief.innerText()).includes(state.profile.earlyCareerPlace))
        if (i >= 2) assert.ok((await brief.innerText()).includes(String(state.profile.roleCount)))
      }
      const counts = page.locator('.career-counts')
      if (i >= 2) {
        assert.equal(await counts.getAttribute('href'), '#experience')
        assert.equal(await page.locator('#experience').count(), 1)
        const numbers = (await counts.innerText()).match(/\d+/g).map(Number)
        assert.deepEqual(numbers, mode === 'famous'
          ? [state.profile.roleCount]
          : [state.profile.roleCount, state.profile.employerCount])
      } else assert.equal(await counts.count(), 0)
      const actualWork = await page.locator('.experience .position').evaluateAll((nodes) =>
        nodes.map((node) => ({
          org: node.querySelector('.employer, .org').textContent,
          total: node.querySelector('.tenure')?.textContent ?? null,
          rows: Array.from(node.querySelectorAll('.job'), (item) => [
            item.querySelector('h3,h4').textContent,
            item.querySelector('.period').textContent,
          ]),
        })),
      )
      assert.deepEqual(
        actualWork,
        state.profile.experience.map(({ org, duration, roles }) => ({
          org,
          total: duration || (roles.length > 1 ? roles.length + (mode === 'famous' ? ' milestones' : ' entries') : null),
          rows: roles.map(({ title, period }) => [title, period]),
        })),
      )
      if (i === 0) {
        assert.ok(await page.locator('.geo').isVisible())
        assert.equal(await page.locator('.affiliations a').count(),0)
        await page.locator('.leaf:not([hidden]) a').tap()
        assert.equal(await page.evaluate(() => document.activeElement.id),'step-0')
        await page.locator('#step-0 .back-to-guess').tap()
        assert.equal(await page.evaluate(() => document.activeElement.id),'name')
      } else {
        const orgs = [...new Set([state.clues[i].org, ...state.clues.slice(0,i).map(c=>c.org)])].slice(0,2)
        assert.deepEqual((await page.locator('.affiliations a').allTextContents()).map(s=>s.trim()),orgs)
      }
      for (let j = 0; j <= i; j++) {
        const row = await page.locator('#step-' + j).evaluate((el) => el.closest('.position').textContent)
        assert.ok(
          row.includes(state.clues[j].org) &&
            row.includes(state.clues[j].title) &&
            row.includes(state.clues[j].period || state.clues[j].year),
        )
      }
      assert.equal(await page.locator('.avatar img[src*="portraits/"]').count(), i === 4 ? 1 : 0)
      assert.equal(await page.locator('.hidden-name').count(), i === 4 ? 1 : 0)
      assert.equal(await page.locator('.profile .photo-credit').count(), 0)
      if (i < 4) {
        await page.locator('#flip').tap()
        assert.equal(await page.locator('.coin-label strong:visible').textContent(), (state.profile.fieldHint || state.profile.industry) + (i===3 ? 'Starts with ' + Array.from(answer.name)[0] : ''))
        await page.locator('#flip').tap()
        assert.equal(await page.locator('.coin-label strong:visible').count(), 0)
      } else assert.equal(await page.locator('.logbook a:not([hidden])').getAttribute('href'), '#step-' + i)
      assert.ok(!(await page.locator('.feed').innerText()).includes(answer.name))
      if (i === 4) {
        assert.equal(
          await page.locator('.avatar img').getAttribute('src'),
          '/assets/portraits/' + profile.photo,
        )
        assert.equal(await page.locator('a[href^="/credits/"]').count(),0)
        await page.locator('.profile-info').tap()
        const credit = page.locator('dialog[open] .photo-credit')
        assert.match(await credit.innerText(), /Portrait credit/i)
        const detail = page.locator('dialog[open] .file-brief')
        assert.ok(await detail.isVisible())
        const brief = await detail.innerText()
        assert.ok(brief.includes(state.profile.earlyCareerPlace))
        assert.ok(brief.includes(state.profile.caption))
        assert.ok(brief.includes(state.profile.roleCount + (mode === 'famous' ? ' career milestones' : ' entries')))
        assert.ok(!(await page.locator('dialog').innerText()).includes(answer.name))
        await page.locator('dialog [data-modal="credit"]').tap()
        await checkCredit(page, profile.photo)
        assert.ok(!(await page.locator('dialog').innerText()).includes(answer.name))
        await page.locator('dialog .ts-button').tap()
        assert.equal(await page.locator('.finalists input').count(),3)
      }
      await page.waitForFunction(() =>
        [...document.images].every((img) => img.complete && img.naturalWidth > 0),
      )
      assert.equal(
        await page
          .locator('.points')
          .innerText()
          .then((t) => parseInt(t)),
        100 - i * 20,
      )
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      assert.equal(await page.locator('.finalists input').count(), i === 4 ? 3 : 0)
      assert.equal(await page.locator('#name').count(), i < 4 ? 1 : 0)
      if (i < 4) await page.locator('#pass').tap()
      total++
    }
    for (const width of [375, 390, 550, 640, 661, 768, 900, 1024, 1366, 320]) {
      await page.setViewportSize({ width, height: 720 })
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            'body,.profile-actions,.profile-actions button,.profile,.game,.feed,.history,aside,nav,.mast,.milestone,.education .jobs,.job,.tenure',
          ),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className),
      )
      assert.deepEqual(overflow, [], day + ' at ' + width + 'px')
      assert.equal(await page.locator('.history .org-mark:visible').count(), education.length + profile.experience.length)
    }
    await page.locator('.education').scrollIntoViewIfNeeded()
    await page.locator('.return-puzzle').tap()
    await page.locator('.finalists label').filter({ hasText: answer.name }).tap()
    await page.locator('button[type=submit]').tap()
    await page.locator('.verdict').waitFor()
    await checkMarks(page)
    assert.equal(await page.locator('h1').textContent(), answer.name)
    await page.locator('dialog[open] .fact').waitFor()
    const frame = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect()
      return {
        overlap: box('.seal').top < box('.fact-score').bottom,
        clipped: box('.fact .photo-credit').bottom > box('.dialog-body').bottom + 1,
        horizontal: document.querySelector('.fact').scrollWidth > document.querySelector('.fact').clientWidth + 1,
      }
    })
    assert.deepEqual(frame, {overlap:false,clipped:false,horizontal:false}, day + ' credit and score')
    assert.equal(await page.locator('.fact-note p').textContent(), answer.note)
    await checkCredit(page, profile.photo)
    await checkActions(page.locator('dialog[open]'))
    assert.ok(await page.locator('dialog').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    assert.equal(await page.locator('.sources,.credits').count(), 0)
    await page.locator('.fact-actions [data-close]').tap()
    const stops = page.locator('.route [data-stop]')
    assert.equal(await stops.count(), 5)
    let previous = 0
    for (const stop of await stops.all()) {
      await stop.tap()
      assert.equal(await stop.getAttribute('aria-pressed'), 'true')
      const year = Number(await stop.locator('time').getAttribute('datetime'))
      assert.ok(await stop.evaluate(button => [...button.children].every(label =>
        label.getBoundingClientRect().width <= button.getBoundingClientRect().width)), day + ' career labels fit')
      assert.ok(year >= previous, day + ' career highlights are chronological')
      previous = year
      const link = page.locator('.landings a:not([hidden])')
      const target = page.locator(await link.getAttribute('href'))
      assert.ok(await target.isVisible())
      assert.equal(await page.locator('.history .newest').count(), 1)
      assert.ok(await target.evaluate(row => row.classList.contains('newest')))
      assert.equal((await page.locator('.almanac span:not([hidden])').textContent()).replace('≈',''), String(year))
      assert.ok((await target.innerText()).includes(await link.locator('span').textContent()))
      assert.ok((await target.innerText()).includes(String(year)))
    }
    await page.locator('.more-links').tap()
    await checkActions(page.locator('.profile'))
    assert.equal(await page.locator('.job').count(), profile.experience.flatMap((g) => g.roles).length)
    await page.waitForFunction(() =>
      [...document.images].every((img) => img.complete && img.naturalWidth > 0),
    )
    if (profile.experience.some((g) => g.org === 'Goldman Sachs' && g.roles.length > 4)) {
      const company = page
        .locator('.position')
        .filter({ has: page.locator('.employer', { hasText: 'Goldman Sachs' }) })
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 960 })
        await page.evaluate(() => window.scrollTo(0, 0))
        const box = await page.locator('.experience').boundingBox()
        const row = await company.boundingBox()
        const clip = { x: box.x, y: box.y, width: box.width, height: row.y + row.height - box.y + 16 }
        await page.screenshot({
          fullPage: true,
          clip,
          path: '.shots/v7/goldman' + (width === 390 ? '-phone' : '') + '.png',
        })
      }
      await page.setViewportSize({ width: 320, height: 720 })
    }
    await page.locator('.profile-info').tap()
    await checkCredit(page, profile.photo)
    await page.locator('dialog [data-close]').tap()
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
  const expectedFiles = new Set()
  for (const day of dates) {
    const round = play(day, Array(5).fill(null), gameDay(), mode)
    for (const { org } of [...round.profile.experience, round.clues[0], ...round.profile.earlierEducation])
      if (marks[org]) expectedFiles.add(marks[org])
  }
  for (const file of expectedFiles) assert.ok(seen.has(file), file)
  console.log('Checked all', seen.size, 'restored marks in the archive')
  const firstExpired = new Date(dates.at(-1))
  firstExpired.setUTCDate(firstExpired.getUTCDate() - 1)
  const response = await page.goto(root + gameLink(mode, firstExpired.toISOString().slice(0, 10)))
  assert.equal(response.status(), 404)
  assert.match(await page.locator('.missing p').innerText(), /outside the archive/)
  await page.locator('.ts-button').tap()
  await page.locator('.verdict').waitFor()
  assert.deepEqual(errors, [])
  console.log(
    `Passed ${Object.keys(portraits).length} portrait credits and ${dates.length} ${mode} mobile rounds, ${total} clues, all final shortlists and an expired-link recovery`,
  )
} finally {
  await browser.close()
}
