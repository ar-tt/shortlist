import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import handler from '../api/index.mjs'
import { gameDay } from '../public/rules.mjs'
import { staticPaths } from '../server.mjs'

async function request(url, chunks) {
  const req = Object.assign(new EventEmitter(), { url, method: chunks ? 'POST' : 'GET' })
  const response = { headers: {} }
  const done = handler(req, {
    setHeader(key, value) {
      response.headers[key] = value
    },
    writeHead(status, headers) {
      response.status = status
      Object.assign(response.headers, headers)
    },
    end(data) {
      response.data = data
    },
  })
  if (chunks) {
    for (const chunk of chunks) req.emit('data', chunk)
    req.emit('end')
  }
  await done
  return response
}

test('Vercel body replay accepts split Unicode names and rejects bad rounds', async () => {
  const moves = ['王强', null]
  const body = Buffer.from(JSON.stringify({ day: gameDay(), moves }))
  const split = body.indexOf('王') + 1
  const result = await request('/round', [body.subarray(0, split), body.subarray(split)])
  assert.equal(result.status, 200)
  assert.deepEqual(JSON.parse(result.data).moves, moves)
  assert.equal(result.headers['Cache-Control'], 'no-store')
  assert.equal((await request('/round', [Buffer.from('{')])).status, 400)
  assert.equal((await request('/round', [Buffer.alloc(2048), Buffer.from(' ')])).status, 413)
})

test('CDN output excludes templates, private files and images with per-file headers', async () => {
  for (const path of staticPaths)
    assert.doesNotMatch(path, /\.html$|^\/(?:api|content|assets\/(?:portraits|marks))\//)
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
  assert.equal(config.outputDirectory, 'dist')
  const page = await request('/play')
  assert.equal(page.status, 200)
  assert.match(page.data, /<button type="submit"[^>]*disabled/)
  assert.match(page.data, /<input id="name"[^>]*disabled/)
  assert.match(page.data, /<button [^>]*id="pass"[^>]*disabled/)
  for (const { key, value } of config.headers[0].headers) assert.equal(page.headers[key], value, key)
  assert.equal((await request('/landing.html')).status, 404)
  assert.equal((await request('/content/finance.mjs')).status, 404)
})

test('the shared footer links to a spoiler-free profile disclosure on every page', async () => {
  for (const path of ['/', '/play', '/famous', '/?practice=1', '/missing', '/legal']) {
    const page = await request(path)
    assert.equal(page.status, path === '/missing' ? 404 : 200)
    assert.equal(page.data.match(/<footer\b/g)?.length, 1)
    assert.ok(!page.data.includes('%FOOTER%'))
    for (const hash of ['', '#credits', '#privacy']) assert.ok(page.data.includes('href="/legal' + hash + '"'))
    assert.ok(page.data.includes('/notices.css'))
  }
  const { data } = await request('/legal')
  assert.match(data, /id="privacy"/)
  assert.match(data, /id="credits"/)
  assert.match(data, /What can match exactly/)
  assert.match(data, /linkedin\.com\/legal\/user-agreement/)
  assert.doesNotMatch(data, /\/assets\/portraits\/|\/credits\/|linkedin\.com\/in\//)
  assert.equal((await request('/legal.html')).status, 404)
  assert.equal((await request('/content/profile-template.json')).status, 404)
  assert.equal((await request('/content/famous.mjs')).status, 404)
  assert.equal((await request('/content/guide.mjs')).status, 404)
  assert.match((await request('/assets/three-license.txt')).data.toString(), /MIT License/)
})

test('only the generic first clue can be warmed and it expires at the daily reset', async () => {
  const cache = (await request('/play')).headers['Cache-Control']
  assert.match(cache, /^(no-store|private, max-age=\d+, must-revalidate)$/)
  assert.ok(Number(cache.match(/\d+/)?.[0] || 0) <= 90)
  for (const path of ['/', '/play?practice=1', '/?day=' + gameDay(), '/legal'])
    assert.equal((await request(path)).headers['Cache-Control'], 'no-store')
})
