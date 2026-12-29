import { chromium } from 'playwright'
import { mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { gameDay, gameLink } from '../public/rules.mjs'
import { archive, play } from '../game.mjs'
import { origin, localOnly } from './support.mjs'
const today = gameDay()
const out = process.env.SHOTS || '.shots/editions'
await mkdir(out, { recursive: true })
const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
const motions = new Set()
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await localOnly(p, errors)
  p.setDefaultTimeout(12000)
  p.on('pageerror', (err) => errors.push(err.message))
  async function check(label) {
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(300)
    await p.screenshot({ path: out + '/' + label + '.png' })
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label)
    if (!(await p.evaluate(() => Boolean(window.axe)))) await p.evaluate(axe + ';void(0)')
    const issues = await p.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    )
    console.log(label, JSON.stringify(issues))
    errors.push(...issues)
  }
  await p.goto(origin)
  await p.tap('.easy')
  await p.waitForURL(origin + '/famous')
  await p.locator('#name:enabled').waitFor()
  await check('famous')
  const famous = play(today, Array(5).fill(null), today, 'famous').answer.name
  await p.fill('#name', 'Draft')
  await p.tap('#hints')
  await p.locator('.hint-list').waitFor()
  const pencil = p.locator('[data-cross]').first()
  const candidate = await pencil.getAttribute('data-cross')
  assert.equal(await pencil.getAttribute('aria-label'), 'Cross out ' + candidate)
  await pencil.tap()
  assert.equal(await pencil.getAttribute('aria-pressed'), 'true')
  assert.equal(await pencil.getAttribute('aria-label'), 'Restore ' + candidate)
  await check('famous-guide')
  await p.keyboard.press('Escape')
  assert.equal(await p.inputValue('#name'), 'Draft')
  await p.tap('#hints')
  assert.equal(await pencil.getAttribute('aria-pressed'), 'true')
  await pencil.press('Space')
  assert.equal(await pencil.getAttribute('aria-pressed'), 'false')
  await p.locator('[data-candidate]').filter({ hasText: famous }).tap()
  assert.equal(await p.inputValue('#name'), famous)
  assert.equal(await p.textContent('.points'), '100 pts')
  await p.tap('#guess button[type=submit]')
  await p.locator('.fact .save-ticket[href^="data:image/png"]').waitFor()
  await p.waitForTimeout(930)
  await check('famous-card')
  await p.tap('dialog [data-close]')
  await p.reload()
  await p.locator('.round-details summary').tap()
  assert.match(await p.locator('.round-details p').first().innerText(), /Played with name hints/)
  await p.locator('.round-details summary').tap()
  assert.equal(await p.locator('dialog[open]').count(), 0)
  await p.tap('nav [data-modal=stats]')
  assert.deepEqual(await p.locator('dd').allTextContents(), ['1', '1', '1', '100'])
  await p.tap('dialog [data-close]')
  await p.tap('nav [data-modal=archive]')
  assert.equal(await p.locator('.dates a[href^="/famous"]').count(), 30)
  await p.tap('dialog [data-close]')
  await p.tap('.edition-switch')
  await p.waitForURL(origin + '/play')
  await p.locator('#name:enabled').waitFor()
  await p.tap('nav [data-modal=stats]')
  assert.deepEqual(await p.locator('dd').allTextContents(), ['0', '0', '0', '0'])
  await p.tap('dialog [data-close]')
  await p.tap('#hints')
  await pencil.tap()
  const marked = await pencil.getAttribute('data-cross')
  await p.keyboard.press('Escape')
  await p.tap('#pass')
  await p.locator('[data-leaf="1"][aria-pressed=true]').waitFor()
  await p.tap('#hints')
  await p.locator('.hint-list').waitFor()
  assert.equal(await p.getAttribute('[data-cross][aria-pressed=true]', 'data-cross'), marked)
  await check('finance-guide')
  const answer = play(today, Array(5).fill(null), today).answer.name
  await p.locator('[data-candidate]').filter({ hasText: answer }).tap()
  await p.tap('#guess button[type=submit]')
  await p.locator('.fact .save-ticket[href^="data:image/png"]').waitFor()
  await p.waitForTimeout(900)
  await check('finance-card')
  const sizes = [
    [1440, 900],
    [390, 844],
    [375, 667],
    [320, 640],
    [820, 800],
    [390, 844],
    [320, 640],
  ]
  for (let i = 0; i < 7; i++) {
    const [width, height] = sizes[i]
    await p.setViewportSize({ width, height })
    const mode = i % 2 ? 'finance' : 'famous'
    const day = archive(today, mode)[i]
    const target = play(day, Array(5).fill(null), today, mode).answer.name
    await p.emulateMedia({ reducedMotion: i === 6 ? 'reduce' : 'no-preference' })
    await p.goto(origin + gameLink(mode, day, true))
    await p.locator('#name:enabled').waitFor()
    if (i === 6) {
      await p.tap('#hints')
      await p.locator('.hint-list').waitFor()
      assert.equal(await p.locator('[data-cross][aria-pressed=true]').count(), 0)
      await p.locator('[data-cross]').last().tap()
      assert.ok(await p.locator('.hint-list').evaluate(el => el.scrollWidth <= el.clientWidth))
      assert.equal(await p.locator('.pencil-stroke').last().evaluate(el => getComputedStyle(el).transitionDuration), '0s')
      await check('short-guide')
      await p.keyboard.press('Escape')
    }
    const n = i % 6
    for (let j = 0; j < Math.min(n, 4); j++) {
      await p.tap('#pass')
      await p.locator('[data-leaf="' + (j + 1) + '"][aria-pressed=true]').waitFor()
    }
    if (n === 5) {
      await p.tap('#pass')
      await p.tap('#reveal')
    } else {
      if (n === 4) await p.locator('.finalists label').filter({ hasText: target }).tap()
      else await p.fill('#name', target)
      await p.tap('#guess button[type=submit]')
    }
    await p.locator('.fact .save-ticket[href^="data:image/png"]').waitFor()
    assert.equal(await p.getAttribute('.ticket-stage', 'data-score'), String(100 - n * 20))
    const name = await p.locator('.fact .souvenir').evaluate((el) => getComputedStyle(el).animationName)
    console.log(width, 100 - n * 20, name)
    if (i < 6) {
      assert.ok(name.startsWith('ticket-'))
      motions.add(name)
    } else assert.equal(name, 'none')
    if (n === 0 || n === 4 || n === 5 || i === 3) {
      await p.waitForTimeout(930)
      await check('score-' + i)
    }
    await p.tap('.fact-actions [data-close]')
    assert.equal(await p.textContent('#who'), target)
  }
  assert.equal(motions.size, 6)
  await p.goto(origin + '/famous?day=2001-02-03')
  assert.equal(await p.getAttribute('.actions a:last-child', 'href'), '/famous#archive')
  assert.deepEqual(errors, [])
  console.log(
    'Independent saves, hints, scorecards, six score animations, reduced motion and recovery passed',
  )
} finally {
  await browser.close()
}
