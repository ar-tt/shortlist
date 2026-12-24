import { chromium } from 'playwright'
import { archive, play } from '../game.mjs'
import { gameDay } from '../public/rules.mjs'
import assert from 'node:assert/strict'

const root = process.env.TEST_URL || 'http://127.0.0.1:4400'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const errors = []
try {
  const page = await browser.newPage({
    viewport: { width: 320, height: 720 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(5000)
  page.on('pageerror', (e) => errors.push(e.message))
  const dates = archive(gameDay())
  let total = 0
  for (const day of dates) {
    const { answer, clues, profile } = play(day, Array(5).fill(null))
    const education = [clues[0], ...profile.earlierEducation].map(({ org, title, year, period }) => [
      org,
      title,
      period || year,
    ])
    const res = await page.goto(root + '/?day=' + day)
    assert.equal(res.status(), 200)
    for (let i = 0; i < 5; i++) {
      await page.getByText('Clue ' + (i + 1) + ' of 5', { exact: true }).waitFor()
      assert.equal(await page.locator('.milestone').count(), i + 1)
      assert.equal(await page.locator('.milestone.newest').getAttribute('id'), 'step-' + i)
      const schools = await page
        .locator('.education .position')
        .evaluateAll((rows) =>
          rows.map((row) => ['h3', '.org', '.period'].map((part) => row.querySelector(part).textContent)),
        )
      assert.deepEqual(schools, education)
      assert.equal(await page.locator('.experience .milestone').count(), i)
      const state = play(day, Array(i).fill(null))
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
          total: duration || (roles.length > 1 ? roles.length + ' positions' : null),
          rows: roles.map(({ title, period }) => [title, period]),
        })),
      )
      if (i === 0) {
        assert.deepEqual(
          await page.locator('.affiliations a').allTextContents(),
          education.map(([org]) => org),
        )
        for (const link of await page.locator('.affiliations a').all()) {
          const target = (await link.getAttribute('href')).slice(1)
          await link.tap()
          assert.equal(await page.evaluate(() => document.activeElement.id), target)
        }
      } else {
        assert.equal(await page.locator('.affiliations a:last-child').textContent(), clues[0].org)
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
      assert.ok(!(await page.locator('.feed').innerText()).includes(answer.name))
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
    }
    await page.locator('.return-puzzle').tap()
    await page.locator('.finalists label').filter({ hasText: answer.name }).tap()
    await page.locator('button[type=submit]').tap()
    await page.locator('.verdict').waitFor()
    assert.equal(await page.locator('h1').textContent(), answer.name)
    await page.locator('dialog[open] .fact').waitFor()
    assert.equal(await page.locator('.fact-note p').textContent(), answer.note)
    const dest = page.locator('dialog .destination')
    const url = new URL(await dest.getAttribute('href'))
    assert.equal(url.hostname, 'www.linkedin.com')
    if (answer.linkedin) assert.equal(url.href, answer.linkedin)
    else assert.equal(url.searchParams.get('keywords'), answer.name)
    assert.ok(await page.locator('dialog').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    assert.equal(await page.locator('.sources,.credits').count(), 0)
    await page.locator('.fact-actions [data-close]').tap()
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
          path: '.shots/v5/goldman' + (width === 390 ? '-phone' : '') + '.png',
        })
      }
      await page.setViewportSize({ width: 320, height: 720 })
    }
    if (answer.photoCredit) {
      await page.locator('.profile-info').tap()
      await page.locator('dialog a[href*="commons.wikimedia.org"]').waitFor()
      await page.locator('dialog [data-close]').tap()
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
  const firstExpired = new Date(dates.at(-1))
  firstExpired.setUTCDate(firstExpired.getUTCDate() - 1)
  const response = await page.goto(root + '/?day=' + firstExpired.toISOString().slice(0, 10))
  assert.equal(response.status(), 404)
  await page.locator('.ts-button').tap()
  await page.locator('.verdict').waitFor()
  assert.deepEqual(errors, [])
  console.log(
    `Passed ${dates.length} mobile rounds, ${total} clues, all final shortlists and an expired-link recovery`,
  )
} finally {
  await browser.close()
}
