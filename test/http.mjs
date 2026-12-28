import { strict as assert } from 'node:assert'
import { readFile, readdir } from 'node:fs/promises'
import { archive } from '../game.mjs'
import { gameDay } from '../public/rules.mjs'
import markCredits from '../content/mark-credits.mjs'
import { marks } from '../public/marks.mjs'
import portraits from '../content/portraits.mjs'
import { checkRoundData, origin } from './support.mjs'

const dates = archive(gameDay())
const get = (path) => fetch(origin + path, { redirect: 'error' })
const root = await get('/')
assert.equal(root.status, 200)
const intro = await root.text()
assert.match(intro, /<h1>Shortlist<\/h1>/)
assert.match(intro, /href="\/play"/)
assert.ok(intro.includes('datetime="' + dates[0] + '"'))
assert.ok(!intro.includes('id="initial"'))
const game = await get('/play')
assert.equal(game.status, 200)
assert.equal(game.headers.get('referrer-policy'), 'no-referrer')
const policy = game.headers.get('content-security-policy')
assert.match(policy, /frame-ancestors 'none'/)
assert.match(policy, /default-src 'self'(?:;|$)/)
assert.doesNotMatch(policy, /script-src[^;]*(?:unsafe|https?:|\*)/)
const html = await game.text()
const { initial } = JSON.parse(html.match(/<script id="initial"[^>]+>([^<]+)<\/script>/)[1])
checkRoundData(initial)
assert.equal(initial.clues.length, 1)
assert.equal(initial.answer, undefined)
assert.deepEqual(initial.choices, [])
assert.equal(html.includes('"roster"'), false)
assert.equal(html.includes('"aliases"'), false)
assert.doesNotMatch(
  intro + html,
  /(?:href|src)="https?:\/\/(?:www\.)?linkedin\.com|\/(?:portraits|covers|credits)\//i,
)
assert.doesNotMatch(intro, /\/assets\/marks\//)
console.log('HTTP 200 on the spoiler-free landing page and /play with one clue and no roster')
const mit = await readFile(new URL('../node_modules/three/LICENSE', import.meta.url), 'utf8')
for (const [path, status] of [
  ['/expired', 404],
  ['/robots.txt', 200],
  ['/sitemap.xml', 200],
  ['/assets/mark.svg', 200],
  ['/assets/deck.webp', 200],
  ['/three.module.js', 200],
  ['/three.core.js', 200],
  ['/gsap.min.js', 200],
  ['/assets/OFL.txt', 200],
  ['/node_modules/three/package.json', 404],
  ['/content/portraits.mjs', 404],
  ['/LOGOS.md', 404],
  ['/marks.mjs', 200],
  ['/assets/marks/unknown.png', 404],
  ['/assets/marks/linkedin.png', 404],
  ['/assets/marks/university-of-oxford.png', 404],
  ['/assets/network.svg', 404],
  ['/credits/', 404],
  ['/credits/abcdef1234.webp', 404],
  ['/assets/portraits/abcdef1234.webp', 404],
  ['/scene.mjs', 200],
  ['/landing.css', 200],
  ['/?practice=1', 200],
]) {
  const res = await get(path)
  assert.equal(res.status, status, path)
  if (path.startsWith('/three.')) assert.ok((await res.text()).includes(mit.trim()), path)
  if (path === '/gsap.min.js')
    assert.match(await res.text(), /@license Copyright[^*]+GreenSock[\s\S]+gsap\.com\/standard-license/)
  if (path === '/assets/OFL.txt') assert.match(await res.text(), /SIL OPEN FONT LICENSE Version 1\.1/)
  console.log(res.status, path)
}
// Check every V6 filename, including stale bookmarks and deliberately excluded images.
const review = await readFile(new URL('../LOGOS.md', import.meta.url), 'utf8')
const decisions = [...review.matchAll(/\| (Restore|Re-source|Hold) \| `([a-z0-9-]+\.png)` \|/g)]
assert.equal(decisions.length, 99)
assert.equal(new Set(decisions.map(([, , file]) => file)).size, 99)
const published = new Set(Object.values(marks))
const onDisk = await readdir(new URL('../public/assets/marks/', import.meta.url))
assert.deepEqual(onDisk.filter((f) => !f.startsWith('.')).sort(), [...published].sort())
for (const [, decision, file] of decisions) {
  const included = decision !== 'Hold'
  assert.equal(published.has(file), included, file)
  const res = await get('/assets/marks/' + file)
  assert.equal(res.status, included ? 200 : 404, file)
  if (!included) continue
  assert.equal(res.headers.get('content-type'), 'image/png')
  assert.equal(res.headers.get('x-robots-tag'), 'noindex')
  assert.equal(Buffer.from(await res.arrayBuffer()).toString('ascii', 1, 4), 'PNG')
}
console.log('Checked all 99 marks against the review, public files and HTTP allowlist')
for (const file of Object.keys(markCredits)) {
  const image = await get('/assets/marks/' + file)
  assert.equal(image.status, 200, file)
  assert.equal(image.headers.get('link'), '</artwork/' + file + '>; rel="describedby"')
  assert.equal(image.headers.get('content-type'), 'image/png')
  assert.equal(Buffer.from(await image.arrayBuffer()).toString('ascii', 1, 4), 'PNG')
  const credit = await get('/artwork/' + file)
  assert.equal(credit.status, 200, file)
  assert.match(credit.headers.get('x-robots-tag'), /noindex/)
  const html = await credit.text()
  assert.ok(html.includes(markCredits[file].source.replaceAll('&', '&amp;')), file)
  assert.ok(html.includes('/assets/marks/' + file), file)
}
assert.equal((await get('/artwork/unknown.png')).status, 404)
console.log('Checked', Object.keys(markCredits).length, 'additional images and credit pages')
const retired = [
  '4c6ff3d6c8f6e0',
  '5e265ea75e85b6',
  '970ebe47ba869f',
  '5286fee4228469',
  '9c868ce662da54',
  '3b20240e8b1009',
  '4d2bc64af6a221',
  'cea1f38e3f8422',
  'cdca5bb29878c6',
  '940b20aa175b73',
]
for (const key of retired) {
  for (const prefix of ['/assets/portraits/', '/credits/']) {
    const path = prefix + key + '.webp'
    assert.equal((await get(path)).status, 404, path)
  }
}
for (const key of ['a2729b', 'f6234b', 'ce2927', 'ec7127', 'bd729f']) {
  assert.equal((await get('/assets/covers/' + key + '.webp')).status, 404, key)
}
const files = await readdir(new URL('../public/assets/portraits/', import.meta.url))
assert.deepEqual(
  files.filter((file) => !file.startsWith('.')).sort(),
  Object.values(portraits)
    .map((p) => p.file)
    .sort(),
)
for (const { file } of Object.values(portraits)) {
  const image = await get('/assets/portraits/' + file)
  assert.equal(image.status, 200, file)
  assert.equal(image.headers.get('content-type'), 'image/webp')
  assert.match(image.headers.get('x-robots-tag'), /noindex/)
  assert.equal(image.headers.get('link'), '</credits/' + file + '>; rel="describedby"')
  assert.equal(Buffer.from(await image.arrayBuffer()).toString('ascii', 8, 12), 'WEBP')
  const credit = await get('/credits/' + file)
  assert.equal(credit.status, 200, file)
  assert.match(credit.headers.get('content-type'), /^text\/html/)
  assert.match(credit.headers.get('x-robots-tag'), /noindex/)
  assert.doesNotMatch(await credit.text(), /linkedin\.com|licdn\.com/i)
}
console.log('Checked all portrait and credit routes, retired assets, security headers and license notices')
const titles = new Set()
const descriptions = new Set()
for (const day of dates) {
  const page = await get('/?day=' + day)
  assert.equal(page.status, 200)
  const html = await page.text()
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
  descriptions.add(html.match(/name="description"\s+content="([^"]+)"/)[1])
  const canonical = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1])
  assert.equal(canonical.searchParams.get('day'), day)
}
assert.equal(titles.size, 30)
assert.equal(descriptions.size, 30)
console.log(
  'HTTP 200 with one H1, unique title, description and dated canonical on each of the 30 game pages',
)
const image = html.match(/<meta property="og:image" content="([^"]+)"/)[1]
const og = await get(new URL(image).pathname)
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
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ day: dates[0], moves }),
  })
const next = await (await post([null])).json()
checkRoundData(next)
assert.equal(next.clues.length, 2)
assert.equal(next.answer, undefined)
const outsider = await (await post(['Ada Lovelace'])).json()
assert.deepEqual(outsider.moves, ['Ada Lovelace'])
assert.deepEqual(outsider.choices, [])
assert.equal((await post([''])).status, 400)
assert.equal((await post(['<script>'])).status, 400)
assert.equal((await post(['Ada Lovelace', 'Ada Lovelace'])).status, 400)
const final = await (await post(['Ada Lovelace', '王强', 'John Doe', null])).json()
checkRoundData(final)
assert.equal(final.choices.length, 3)
assert.equal(final.answer, undefined)
const complete = await (await post([null, null, null, null, null])).json()
checkRoundData(complete)
assert.ok(complete.answer.note)
assert.equal(complete.answer.sources, undefined)
assert.equal(complete.answer.credits, undefined)
assert.equal((await post([null, null, null, null, null])).status, 200)
console.log('Round API passed clue, invalid selection and completion checks')
