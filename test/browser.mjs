// Run against a test server. Each scenario uses its own isolated browser profile.
import assert from 'node:assert/strict'
import { writeFile, mkdir, readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createRequire } from 'node:module'
import { play, roster } from '../game.mjs'
import { gameDay, offset } from '../public/rules.mjs'
import { localOnly, origin as root } from './support.mjs'

const out = process.env.SHOTS || '.shots/v7/play'
const today = gameDay()
const answer = play(today, Array(5).fill(null)).answer
const correct = roster.find((p) => p.name === answer.name)
const axeSource = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const report = []
const errors = []
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
await mkdir(out, { recursive: true })
async function open(width, height, touch = false, path = '/play') {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: touch,
    hasTouch: touch,
    reducedMotion: touch ? 'reduce' : 'no-preference',
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  await localOnly(page, errors)
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (log) => {
    if (log.type() === 'error') errors.push(log.text())
  })
  page.setDefaultTimeout(root.startsWith('https:') ? 20000 : 4500)
  await page.goto(root + path)
  return page
}
async function shot(page, name, audit = true) {
  await page.waitForTimeout(620)
  await page.screenshot({
    path: `${out}/${name}.png`,
    fullPage: !(await page.locator('dialog[open]').count()),
  })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert.ok(overflow <= 0, `${name} overflows by ${overflow}`)
  if (!audit) return
  // Evaluate the audit tool via Playwright so the real page CSP stays enabled.
  await page.evaluate(axeSource)
  const violations = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [
      v.id,
      v.impact,
      v.nodes.map((n) => [n.target, n.failureSummary]),
    ]),
  )
  report.push({ name, overflow, violations })
  console.log(name, JSON.stringify(violations).slice(0, 600))
}
async function expectText(page, selector, text) {
  await page.locator(selector).filter({ hasText: text }).first().waitFor()
}
async function copyName(page, selector, denied = false) {
  const scope = page.locator(selector)
  const field = scope.locator('[data-name-field]')
  assert.ok(await field.isHidden())
  await scope.locator('[data-copy-name]').click()
  if (denied) {
    await field.waitFor()
    assert.equal(await field.inputValue(), correct.name)
    assert.ok(
      await field.evaluate(
        (el) =>
          document.activeElement === el && el.selectionStart === 0 && el.selectionEnd === el.value.length,
      ),
    )
  } else {
    await page.waitForFunction(async (name) => (await navigator.clipboard.readText()) === name, correct.name)
    assert.ok(await field.isHidden())
  }
}
try {
  const p = await open(1440, 900, false, '/')
  await expectText(p, '.play', 'Play today’s finance puzzle')
  await shot(p, 'desktop-opening')
  if (await p.evaluate(() => !!document.querySelector('canvas').getContext('webgl2'))) {
    await p.locator('.deck.ready').waitFor()
    await p.mouse.move(1200, 240)
  }
  await p.keyboard.press('Tab')
  assert.ok(await p.locator('.skip').evaluate((el) => el === document.activeElement))
  await p.locator('.turn').focus()
  await p.keyboard.press('Enter')
  await expectText(p, '#rules','Guess a full name')
  await shot(p, 'desktop-rules')
  await p.keyboard.press('Escape')
  assert.ok(await p.locator('#rules').isHidden())
  // Navigation starts with the link. Never hold the request for a tween.
  await p.evaluate(() => window.addEventListener('click', e => {
    if (e.target.closest('.play')) sessionStorage.setItem('shortlist-test:intercepted', String(e.defaultPrevented))
  }))
  await p.locator('.play').focus()
  await p.keyboard.press('Enter')
  await p.waitForURL(root + '/play')
  await expectText(p, '.path-head', 'Clue 1 of 5')
  assert.equal(await p.evaluate(() => sessionStorage.getItem('shortlist-test:intercepted')), 'false')
  assert.equal(await p.locator('.arrival, .handoff').count(), 0)
  await shot(p, 'desktop-start')
  await p.keyboard.press('Tab')
  assert.equal(await p.locator('.skip').evaluate((el) => el === document.activeElement), true)
  await p.locator('button[data-modal=help]').focus()
  await p.keyboard.press('Enter')
  await shot(p, 'desktop-help')
  await p.keyboard.press('Escape')
  assert(await p.locator('[data-modal=help]').evaluate((el) => el === document.activeElement))
  await p.click('.profile-info')
  await expectText(p, 'dialog', 'public biographies')
  assert.equal(await p.locator('dialog a[href^="/credits/"]').count(), 0)
  await p.keyboard.press('Escape')
  await p.click('.guess-text')
  const textbox = p.locator('#name')
  assert.ok(await textbox.evaluate((el) => el === document.activeElement))
  assert.equal(await p.locator('[role=option],.prospects,.finalists,#dropdown').count(), 0)
  await p.keyboard.press('Enter')
  await expectText(p, '#error', 'Enter a name')
  await textbox.fill('Ada Lovelace')
  await p.keyboard.press('Enter')
  await expectText(p, '.points', '80 pts')
  await expectText(p, '.miss', 'Ada Lovelace')
  await p.fill('#name', 'ada LOVELACE')
  await p.keyboard.press('Enter')
  await expectText(p, '#error', 'already')
  await expectText(p, '.points', '80 pts')
  await p.click('#pass')
  await expectText(p, '.points', '60 pts')
  await shot(p, 'desktop-clue3')
  await p.click('.career-counts')
  await p.waitForFunction(
    () =>
      location.hash === '#experience' &&
      document.querySelector('#experience').getBoundingClientRect().top < innerHeight,
  )
  await p.fill('#name', 'draft')
  await p.click('[data-leaf="0"]')
  await expectText(p, '.path-head', 'Review 1 of 3')
  await p.locator('[data-leaf="0"]').press('ArrowRight')
  await expectText(p, '.path-head', 'Review 2 of 3')
  await p.keyboard.press('End')
  await expectText(p, '.path-head', 'Clue 3 of 5')
  await p.keyboard.press('ArrowRight')
  assert.equal(await p.locator('[data-leaf="3"]').isDisabled(), true)
  assert.equal(await p.inputValue('#name'), 'draft')
  await p.click('[data-leaf="2"]')
  await expectText(p, '.points', '60 pts')
  await p.click('.affiliations a:last-child')
  await expectText(p, '.path-head', 'Clue 3 of 5')
  assert.equal(await p.locator('.history .milestone').count(), 3)
  assert.equal(await p.evaluate(() => document.activeElement.id), 'step-0')
  assert.equal(await p.inputValue('#name'), 'draft')
  await p.click('.brand')
  await expectText(p, '.play', 'Resume Finance')
  await p.click('.play')
  await expectText(p, '.path-head', 'Clue 3 of 5')
  const misspelled = correct.name.slice(0, 2) + 'xx' + correct.name.slice(4)
  await p.fill('#name', misspelled)
  await p.click('button[type=submit]')
  await expectText(p, 'h1', correct.name)
  await expectText(p, '.verdict', 'Solved in 3 clues!')
  await expectText(p, 'dialog[open] .fact-note', answer.note)
  await expectText(p, '.fact .fixed-name', 'corrected')
  await shot(p, 'desktop-fact')
  await copyName(p, 'dialog[open]')
  await p.keyboard.press('Escape')
  await p.click('.reopen-fact')
  await p.click('.fact-actions [data-close]')
  assert.equal(await p.locator('.history li .milestone').count(), 5)
  assert.equal(await p.locator('.sources, .credits, .references').count(), 0)
  await shot(p, 'desktop-solved')
  await p.click('.ticket-button')
  await p.locator('.save-ticket[href^="data:image/png"]').waitFor()
  await shot(p,'desktop-ticket')
  const [download]=await Promise.all([p.waitForEvent('download'),p.click('.save-ticket')])
  assert.match(download.suggestedFilename(), /^Shortlist-\d+\.png$/)
  const image = await readFile(await download.path())
  assert.equal(image.readUInt32BE(16),1200)
  assert.equal(image.readUInt32BE(20),780)
  await p.keyboard.press('Escape')
  await p.evaluate(() => navigator.clipboard.writeText(''))
  await p.click('.more-links')
  await copyName(p, '.profile')
  await p.click('#share')
  await p.waitForFunction(async () => (await navigator.clipboard.readText()).includes('60/100'))
  const text = await p.evaluate(() => navigator.clipboard.readText())
  assert(text.includes('60/100') && !text.includes(correct.name))
  await p.click('.brand')
  await expectText(p, '.play', 'View Finance result')
  await p.click('.play')
  await expectText(p, 'h1', correct.name)
  await p.click('[data-modal=stats]')
  await expectText(p, '.numbers', '60')
  await shot(p, 'desktop-stats')
  await p.keyboard.press('Escape')
  await p.click('nav [data-modal=archive]')
  await shot(p, 'desktop-archive')
  assert.equal(await p.locator('.dates a').count(), 30)
  // With a daily streak, a late module used to replace an already typed archive guess.
  await p.route('**/app.mjs', async route => {
    await new Promise(resolve => setTimeout(resolve, 450))
    await route.continue()
  }, { times: 1 })
  await p.locator('.dates a').nth(1).click()
  await expectText(p, '.datebar', 'Archive')
  const yesterday = offset(today, -1)
  await p.fill('#name', play(yesterday, Array(5).fill(null)).answer.name)
  await p.click('button[type=submit]')
  await expectText(p, '.verdict', 'Solved in 1 clue!')
  await p.keyboard.press('Escape')
  await p.click('[data-modal=stats]')
  assert.deepEqual(await p.locator('dd').allTextContents(), ['1', '1', '1', '60'])
  await p.keyboard.press('Escape')
  await p.click('.round-details summary')
  await expectText(p, '.round-details .attempts', 'Solved')
  await p.click('.round-details a[href*="practice"]')
  await expectText(p, '.datebar', 'Practice')
  await expectText(p, '.path-head', 'Clue 1 of 5')
  await p.click('#pass')
  await expectText(p, '.path-head', 'Clue 2 of 5')
  await p.click('.date a')
  await expectText(p, '.verdict', 'Solved in 1 clue!')
  await p.close()
  const mobile = await open(390, 844, true, '/')
  await shot(mobile, 'phone-opening')
  assert(await mobile.locator('.deck img').evaluate((img) => img.naturalWidth > 0))
  assert.equal(await mobile.locator('.deck.ready').count(), 0)
  assert.equal(
    await mobile.evaluate(() =>
      performance.getEntriesByType('resource').some((r) => r.name.includes('three.')),
    ),
    false,
  )
  await mobile.tap('.play')
  await expectText(mobile, '.path-head', 'Clue 1 of 5')
  await shot(mobile, 'phone-start')
  await mobile.fill('#name','Unsubmitted guess')
  const [disclosure] = await Promise.all([
    mobile.waitForEvent('popup'), mobile.locator('footer a[href="/legal"]').tap(),
  ])
  await expectText(disclosure, 'h1', 'How we build each profile')
  await shot(disclosure, 'phone-disclosure')
  await disclosure.close()
  assert.equal(await mobile.inputValue('#name'),'Unsubmitted guess')
  await mobile.fill('#name','')
  await mobile.tap('#name')
  await mobile.fill('#name', '肖恩·王')
  await mobile.tap('button[type=submit]')
  await expectText(mobile, '.points', '80 pts')
  await shot(mobile, 'phone-miss')
  for (let i = 3; i <= 5; i++) {
    await mobile.tap('#pass')
    await expectText(mobile, '.path-head', `Clue ${i} of 5`)
  }
  await shot(mobile, 'phone-last')
  assert.ok(await mobile.locator('#guess button[type=submit]').isDisabled())
  assert.equal(await mobile.locator('.finalists label').count(), 3)
  await mobile.tap('.profile-info')
  assert.equal(await mobile.locator('a[href^="/credits/"]').count(),0)
  await shot(mobile, 'phone-photo-info')
  await mobile.tap('dialog[open] [data-modal="credit"]')
  const credit = mobile.locator('dialog[open] a[href^="/credits/"]')
  await credit.waitFor()
  await shot(mobile,'phone-credit-warning')
  const creditPath = await credit.getAttribute('href')
  assert.match(creditPath, /^\/credits\/[0-9a-f]+\.webp$/)
  await mobile.tap('dialog [data-close]')
  await mobile.locator('.finalists label').nth(1).tap()
  await expectText(mobile,'.picked',await mobile.locator('.finalists label span').nth(1).innerText())
  assert.ok(await mobile.locator('#guess button[type=submit]').evaluate(button=>button.getBoundingClientRect().bottom<=innerHeight))
  assert.ok(await mobile.locator('#who .hidden-name').isVisible())
  await shot(mobile,'phone-pick')
  await mobile.tap('#pass')
  await mobile.tap('dialog .ts-button')
  await mobile.tap('#pass')
  await mobile.tap('#reveal')
  await expectText(mobile, '.verdict', 'Better luck')
  await expectText(mobile, '.points', '0 pts')
  await expectText(mobile, 'dialog[open] .fact-note', answer.note)
  await shot(mobile, 'phone-fact')
  await mobile.tap('.fact-actions [data-close]')
  await mobile.locator('.preview-ticket.printed').waitFor()
  assert.ok(await mobile.locator('.profile-actions').isHidden())
  await shot(mobile, 'phone-loss')
  await mobile.tap('.journey')
  assert.equal(new URL(mobile.url()).hash,'#highlights')
  const stops = mobile.locator('[data-stop]')
  await stops.first().focus()
  await mobile.keyboard.press('End')
  assert.equal(await stops.last().getAttribute('aria-pressed'), 'true')
  await mobile.keyboard.press('ArrowLeft')
  assert.equal(await stops.nth(3).getAttribute('aria-pressed'), 'true')
  await mobile.keyboard.press('Home')
  await mobile.locator('.route').scrollIntoViewIfNeeded()
  const route = await mobile.locator('.route').boundingBox()
  await mobile.mouse.move(route.x + route.width * .1, route.y + route.height / 2)
  await mobile.mouse.down()
  await mobile.mouse.move(route.x + route.width * .9, route.y + route.height / 2, { steps: 8 })
  await mobile.mouse.up()
  assert.equal(await stops.last().getAttribute('aria-pressed'), 'true')
  await mobile.tap('.landings a:not([hidden])')
  assert.equal(new URL(mobile.url()).hash, await mobile.locator('.landings a:not([hidden])').getAttribute('href'))
  await mobile.tap('.ticket-button')
  await mobile.locator('.save-ticket[href^="data:image/png"]').waitFor()
  await shot(mobile,'phone-ticket')
  await mobile.tap('dialog [data-close]')
  const notice = await open(320, 640, true, creditPath)
  await shot(notice, 'phone-credit')
  await notice.close()
  await mobile.tap('nav [data-modal=archive]')
  await shot(mobile, 'phone-archive')
  assert.equal(await mobile.evaluate(()=>{
    const bottom=document.querySelector('.dialog-body').getBoundingClientRect().bottom
    return Array.from(document.querySelectorAll('.dates li')).some(li=>{
      const row=li.getBoundingClientRect()
      return row.top<bottom-1 && row.bottom>bottom+1
    })
  }),false)
  await mobile.close()
  const fallback = await browser.newPage({ viewport: { width: 320, height: 580 } })
  await localOnly(fallback, errors)
  await fallback.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : original.call(this, type, ...args)
    }
  })
  await fallback.goto(root)
  await shot(fallback, 'no-webgl', false)
  assert.ok(
    await fallback
      .locator('.deck img')
      .evaluate((img) => img.naturalWidth > 0 && getComputedStyle(img).visibility === 'visible'),
  )
  await fallback.click('.play')
  await expectText(fallback, '.path-head', 'Clue 1 of 5')
  await fallback.close()
  const small = await open(320, 640, true)
  await small.evaluate(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: async () => {
        throw new DOMException('Permission denied', 'NotAllowedError')
      },
    })
  })
  await small.tap('#name')
  await small.fill('#name', correct.name)
  await small.tap('button[type=submit]')
  await expectText(small, '.verdict', 'Solved in 1 clue!')
  await shot(small, 'small-solved')
  assert.ok(await small.evaluate(()=>{
    const box=s=>document.querySelector(s).getBoundingClientRect()
    return box('.seal').top >= box('.fact-score').bottom && box('.fact .photo-credit').bottom <= box('.dialog-body').bottom
  }))
  await copyName(small, 'dialog[open]', true)
  await small.tap('.fact-actions [data-close]')
  await small.tap('.more-links')
  await copyName(small, '.profile', true)
  await small.tap('#share')
  await small.locator('#copy').waitFor()
  assert.doesNotMatch(await small.inputValue('#copy'), new RegExp(correct.name))
  assert.match(await small.inputValue('#copy'), /100\/100/)
  await small.setViewportSize({ width: 844, height: 390 })
  await small.click('nav [data-modal=archive]')
  await small.locator('.dates a').last().tap()
  await small.tap('#name')
  await shot(small, 'landscape-input', false)
  await small.close()
  const finalist = await open(1280, 800)
  for (let i = 2; i <= 5; i++) {
    await finalist.click('#pass')
    await expectText(finalist, '.path-head', 'Clue ' + i + ' of 5')
  }
  await finalist.locator('.finalists label').filter({ hasText: correct.name }).click()
  await expectText(finalist,'.picked',correct.name)
  await finalist.keyboard.press('Tab')
  assert.ok(await finalist.locator('button[type=submit]').evaluate(el=>document.activeElement===el))
  await shot(finalist, 'desktop-finalists')
  await expectText(finalist, '.guess-text', 'Confirm ' + correct.name)
  await finalist.click('.guess-text')
  await expectText(finalist, '.verdict', 'Solved in 5 clues!')
  await expectText(finalist, '.points', '20 pts')
  await expectText(finalist, 'dialog[open] .fact-note', answer.note)
  await finalist.close()
  assert.deepEqual(errors, [])
  assert.deepEqual(
    report.flatMap((r) => r.violations.filter((v) => ['serious', 'critical'].includes(v[1]))),
    [],
  )
  console.log('Playthroughs passed')
} finally {
  await writeFile(out + '/playthrough.json', JSON.stringify({ errors, report }, null, 2))
  await browser.close()
}
