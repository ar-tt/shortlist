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
