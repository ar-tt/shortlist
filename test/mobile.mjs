import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { gameDay, gameLink } from '../public/rules.mjs'
import { archive } from '../game.mjs'
import { origin } from './support.mjs'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  let count = 0
  page.setDefaultTimeout(7000)
  for (const mode of ['finance', 'famous']) for (const day of archive(gameDay(), mode)) {
    await page.goto(origin + gameLink(mode, day))
    for (let clue = 2; clue <= 5; clue++) {
      await page.click('#pass')
      await page
        .locator('.path-head')
        .filter({ hasText: 'Clue ' + clue + ' of 5' })
        .waitFor()
    }
    assert.ok(await page.locator('#guess button[type=submit]').isDisabled())
    for (const [width, height] of [
      [390, 844],
      [320, 640],
      [375, 667],
      [430, 932],
    ]) {
      await page.setViewportSize({ width, height })
      await page.evaluate(() => window.scrollTo(0, 0))
      const button = page.locator('#guess button[type=submit]')
      await page.evaluate(() => document.fonts.ready)
      const initial = await button.evaluate((el) => el.getBoundingClientRect().bottom + scrollY)
      for (const index of [0, 1, 2]) {
        const control = page.locator('.finalists label').nth(index)
        await control.tap()
        assert.ok(await button.isEnabled())
        assert.equal(await button.innerText(), 'Confirm ' + await control.locator('span').innerText())
        const outcome = await page.evaluate(() => {
          const submit = document.querySelector('#guess button[type=submit]')
          const btn = submit.getBoundingClientRect()
          const name = document.querySelector('.last legend')
          return {
            visible: btn.bottom <= innerHeight + 0.5 && btn.top >= 0,
            bottom: btn.bottom + scrollY,
            overflow:
              name.scrollWidth > name.clientWidth + 1 || document.documentElement.scrollWidth > innerWidth ||
              submit.scrollWidth > submit.clientWidth + 1,
          }
        })
        assert.equal(outcome.overflow, false, day + ' name overflow at ' + width)
        assert.equal(outcome.visible, true, day + ' confirm outside screen at ' + width)
        assert.ok(
          Math.abs(initial - outcome.bottom) < 1,
          day + ' movement at ' + width + ': ' + initial + ' => ' + outcome.bottom,
        )
        count++
      }
    }
  }
  console.log(
    count,
    'finalist selections at four phone widths kept the confirm button stable and fully visible',
  )
} finally {
  await browser.close()
}
