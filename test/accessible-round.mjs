import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { play } from '../game.mjs'
import { gameDay } from '../public/rules.mjs'
import { origin } from './support.mjs'

const out = process.env.SHOTS || '.shots/accessible'
await mkdir(out, { recursive: true })
const today = gameDay()
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 840 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(10000)
  page.on('pageerror', e => errors.push(e.message))
  await page.route('**/*', route => {
    const r = route.request()
    if (new URL(r.url()).origin !== origin || r.resourceType() === 'image') return route.abort()
    return route.continue()
  })
  await page.goto(origin + '/famous')
  const answer = play(today, Array(5).fill(null), today, 'famous')
  await page.locator('#name:enabled').waitFor()
  await page.keyboard.press('Tab')
  assert.ok(await page.locator('.skip:focus').count())
  await page.keyboard.press('Enter')
  async function tabTo(selector) {
    for (let i = 0; i < 55; i++) {
      if (await page.locator(selector + ':focus').count()) return
      await page.keyboard.press('Tab')
    }
    throw Error('No keyboard route to ' + selector)
  }
  await tabTo('#hints')
  await page.keyboard.press('Enter')
  await page.locator('.hint-recap').waitFor()
  assert.equal(await page.locator('.hint-recap').textContent(), answer.profile.notes[0])
  await page.keyboard.press('Escape')
  assert.ok(await page.locator('#hints:focus').count())
  for (let i = 1; i < 5; i++) {
    await tabTo('#pass')
    await page.keyboard.press('Enter')
    await page.locator('#clue-' + i).waitFor()
    assert.equal(await page.locator('.harbor').getAttribute('data-stop-index'), String(i))
    assert.ok(await page.locator(i === 4 ? '.finalists input:focus' : '#name:focus').count())
    assert.ok((await page.locator('#live').textContent()).includes(answer.profile.notes[i]))
  }
  const fieldset = page.locator('#guess fieldset')
  assert.equal(await fieldset.getAttribute('aria-describedby'), 'clue-4')
  assert.ok((await fieldset.ariaSnapshot()).includes('Final shortlist'))
  const target = page.getByRole('radio', { name: answer.answer.name })
  if (!await page.locator('.finalists input:focus').count()) await tabTo('.finalists input')
  for (let i = 0; i < 3 && !await target.isChecked(); i++) await page.keyboard.press('ArrowRight')
  assert.ok(await target.isChecked())
  await tabTo('#guess button[type=submit]')
  await page.keyboard.press('Enter')
  await page.locator('dialog[open] .double-link').waitFor()
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.verdict').textContent(), 'Solved in 5 clues!')
  assert.deepEqual(errors, [])
  await page.close()
  console.log('Finished by keyboard with images blocked, including hints, the text-only fifth clue and scorecard.')

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  phone.on('pageerror', e => errors.push(e.message))
  phone.setDefaultTimeout(15000)
  for (const mode of ['famous','finance']) {
    if (mode === 'famous') await phone.goto(origin + '/famous')
    else await phone.locator('dialog[open] .double-link').tap()
    await phone.locator('#name:enabled').waitFor()
    const state = play(today, Array(5).fill(null), today, mode)
    if (mode === 'finance') {
      await phone.tap('#pass')
      await phone.locator('#clue-1').waitFor()
    }
    await phone.fill('#name', state.answer.name)
    await phone.tap('#guess button[type=submit]')
    await phone.locator('.fact .save-ticket:not([hidden])').waitFor()
    if (mode === 'finance') {
      assert.match(await phone.locator('.fact .double-complete').innerText(), /180\/200/)
      await phone.tap('.fact-actions [data-close]')
      await phone.locator('.after-play').scrollIntoViewIfNeeded()
      await phone.locator('.after-play').screenshot({path:out+'/weekly.png',animations:'disabled'})
      assert.ok((await phone.locator('.next-issue').textContent()).includes(state.nextPreview))
      await phone.reload()
      await phone.locator('.after-play').waitFor()
      assert.match(await phone.locator('.after-play .double-complete').textContent(), /180\/200/)
      await phone.tap('nav [data-modal=stats]')
      assert.equal(await phone.locator('dialog .stamps li').count(),7)
      assert.equal(await phone.locator('dialog .stamps li:last-child').getAttribute('data-punch'),'2')
      assert.equal(await phone.locator('dialog .week-ticket p').textContent(),'2 solved before the portrait · 1 daily double')
      assert.equal(await phone.locator('dialog .dialog-body').getAttribute('tabindex'), '0')
    }
  }
  assert.deepEqual(errors, [])
  console.log('Verified daily double, teaser, cross-edition points, restored ticket and early solves.')
} finally {
  await browser.close()
}
