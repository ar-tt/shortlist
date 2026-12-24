import { strict as assert } from 'node:assert'
import { archive } from '../game.mjs'
import { gameDay } from '../public/rules.mjs'

const origin = process.env.TEST_URL || 'http://127.0.0.1:4400'
const dates = archive(gameDay())
const root = await fetch(origin)
assert.equal(root.status, 200)
const intro = await root.text()
assert.match(intro, /<h1>Shortlist<\/h1>/)
assert.match(intro, /href="\/play"/)
assert.ok(intro.includes('datetime="' + dates[0] + '"'))
assert.ok(!intro.includes('id="initial"'))
const game = await fetch(origin + '/play')
assert.equal(game.status, 200)
const html = await game.text()
const { initial } = JSON.parse(html.match(/<script id="initial"[^>]+>([^<]+)<\/script>/)[1])
assert.equal(initial.clues.length, 1)
assert.equal(initial.answer, undefined)
assert.deepEqual(initial.choices, [])
assert.equal(html.includes('"roster"'), false)
assert.equal(html.includes('"aliases"'), false)
console.log('HTTP 200 on the spoiler-free landing page and /play with one clue and no roster')
for (const [path, status] of [
  ['/expired', 404],
  ['/robots.txt', 200],
  ['/sitemap.xml', 200],
  ['/assets/mark.svg', 200],
  ['/assets/deck.webp', 200],
  ['/three.module.js', 200],
  ['/three.core.js', 200],
  ['/node_modules/three/package.json', 404],
  ['/scene.mjs', 200],
  ['/landing.css', 200],
  ['/?practice=1', 200],
]) {
  const res = await fetch(origin + path)
  assert.equal(res.status, status)
  console.log(res.status, path)
}
const titles = new Set()
const descriptions = new Set()
for (const day of dates) {
  const page = await fetch(origin + '/?day=' + day)
  assert.equal(page.status, 200)
  const html = await page.text()
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
  descriptions.add(html.match(/name="description"\s+content="([^"]+)"/)[1])
  const canonical = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1])
  assert.equal(canonical.searchParams.get('day'), day)
}
assert.equal(titles.size, 14)
assert.equal(descriptions.size, 14)
console.log(
  'HTTP 200 with one H1, unique title, description and dated canonical on each of the 14 game pages',
)
const image = html.match(/<meta property="og:image" content="([^"]+)"/)[1]
const og = await fetch(origin + new URL(image).pathname)
assert.equal(og.status, 200)
const png = Buffer.from(await og.arrayBuffer())
assert.equal(png.toString('ascii', 1, 4), 'PNG')
assert.equal(png.toString('ascii', 12, 16), 'IHDR')
const width = png.readUInt32BE(16),
  height = png.readUInt32BE(20)
assert.deepEqual([width, height], [1200, 630])
console.log('HTTP 200 on og:image, dimensions', width, height)
const post = (moves) =>
  fetch(origin + '/round', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ day: dates[0], moves }),
  })
const next = await (await post([null])).json()
assert.equal(next.clues.length, 2)
assert.equal(next.answer, undefined)
const outsider = await (await post(['Ada Lovelace'])).json()
assert.deepEqual(outsider.moves, ['Ada Lovelace'])
assert.deepEqual(outsider.choices, [])
assert.equal((await post([''])).status, 400)
assert.equal((await post(['<script>'])).status, 400)
assert.equal((await post(['Ada Lovelace', 'Ada Lovelace'])).status, 400)
const final = await (await post(['Ada Lovelace', '王强', 'John Doe', null])).json()
assert.equal(final.choices.length, 3)
assert.equal(final.answer, undefined)
const complete = await (await post([null, null, null, null, null])).json()
assert.ok(complete.answer.note)
assert.equal(complete.answer.sources, undefined)
assert.equal(complete.answer.credits, undefined)
assert.equal((await post([null, null, null, null, null])).status, 200)
console.log('Round API passed clue, invalid selection and completion checks')
