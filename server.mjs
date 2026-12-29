import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { archive, play } from './game.mjs'
import { gameDay, gameLink, edition, issue, nextReset } from './public/rules.mjs'
import { board, header, markNotices } from './public/view.mjs'
import markCredits from './content/mark-credits.mjs'
import { artwork, associated } from './public/organization-art.mjs'
import { marks } from './public/marks.mjs'
import portraits from './content/portraits.mjs'
import { footer } from './notices.mjs'
import { creditPage } from './credit-page.mjs'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4407)
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const defaultURL = domain ? `https://${domain}` : `http://${host}:${port}`
const origin = new URL(process.env.SITE_URL || defaultURL).origin
const base = new URL('./public/', import.meta.url)
const credits = new Map(Object.values(portraits).map((photo) => [photo.file, photo]))
const markPaths = new Set(Object.values(marks).map((file) => '/assets/marks/' + file))
const vendor = new Map([
  ['/assets/three-license.txt', '../node_modules/three/LICENSE'],
  ['/gsap.min.js', '../node_modules/gsap/dist/gsap.min.js'],
  ['/three.module.js', '../node_modules/three/build/three.module.js'],
  ['/three.core.js', '../node_modules/three/build/three.core.js'],
])
const modules = [
  '/app.mjs',
  '/icons.mjs',
  '/marks.mjs',
  '/organization-art.mjs',
  '/view.mjs',
  '/rules.mjs',
  '/landing.mjs',
  '/scene.mjs',
  '/style.css',
  '/landing.css',
  '/paper.css',
  '/notices.css',
  '/ticket.mjs',
  '/deck.min.js',
]
const art = [
  'mark.svg',
  'touch.png',
  'deck.webp',
  'mystery.svg',
  'skyline-880.webp',
  'famous-harbor.webp',
  'finance-harbor.webp',
  'finance-harbor-phone.webp',
  'famous-harbor-phone.webp',
  'skyline-1540.webp',
  'share.png',
  'font.css',
  'OFL.txt',
  'display.woff2',
  'display-OFL.txt',
  'print.webp',
  'deck-v8.webp',
  'deck-phone.webp',
  'city.svg',
  'ferry.svg',
]
// Only these files may be served directly from the CDN. Portraits and marks
// need per-file response headers, and HTML must be rendered for each request.
export const staticPaths = new Set([...modules, ...vendor.keys(), ...art.map((name) => '/assets/' + name)])
const types = {
  '.css': 'text/css',
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
}

export async function readAsset(path) {
  const data = await readFile(new URL(vendor.get(path) || path.slice(1), base))
  if (path.startsWith('/three.') || path === '/deck.min.js') {
    const license = await readFile(new URL('../node_modules/three/LICENSE', base), 'utf8')
    if (!data.includes(license.trim()))
      return Buffer.concat([Buffer.from('/*!\n' + license + '\n*/\n'), data])
  }
  return data
}

export function createGameServer() {
  return createServer(handleRequest)
}

// Vercel replays the body through data/end events after its helpers have
// consumed the original stream. Buffer before decoding split UTF-8 characters.
function roundBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > 2048) return resolve(null)
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

export async function handleRequest(req, res) {
  function send(status, data, type = 'text/html', cache = 'no-store') {
    res.writeHead(status, {
      'Content-Type': /^(image|font)\//.test(type) ? type : type + '; charset=utf-8',
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'X-Frame-Options': 'DENY',
      'Content-Security-Policy':
        "default-src 'self'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'",
    })
    res.end(data)
  }
  try {
    const url = new URL(req.url, origin)
    const path = url.pathname
    const now = Date.now()
    const today = gameDay(now)
    if (path === '/round' && req.method === 'POST') {
      const body = await roundBody(req)
      if (body === null) return send(413, 'Too large', 'text/plain')
      const { day, moves, mode, help } = JSON.parse(body) ?? {}
      try {
        return send(200, JSON.stringify(play(day, moves, today, mode, help)), 'application/json')
      } catch (error) {
        if (error instanceof RangeError) return send(400, error.message, 'text/plain')
        throw error
      }
    }
    if (!['GET', 'HEAD'].includes(req.method)) return send(405, 'Method not allowed', 'text/plain')
    if (path === '/robots.txt')
      return send(200, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml`, 'text/plain')
    if (path === '/sitemap.xml')
      return send(
        200,
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>`,
        'application/xml',
      )
    if (path === '/legal') {
      const legal = await readFile(new URL('legal.html', base), 'utf8')
      return send(200, legal.replaceAll('%ORIGIN%', origin).replace('%FOOTER%', footer()))
    }
    const home = path === '/' || path === '/index.html'
    if (home && !url.searchParams.has('day') && url.searchParams.get('practice') !== '1') {
      const intro = await readFile(new URL('landing.html', base), 'utf8')
      const date = new Date(today + 'T12:00Z').toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      })
      return send(
        200,
        intro
          .replaceAll('%ORIGIN%', origin)
          .replace('%FOOTER%', footer())
          .replaceAll('%DAY%', today)
          .replace('%DATE%', date)
          .replace('%EDITION%', edition(today)),
      )
    }
    const famous = path === '/famous'
    const mode = famous ? 'famous' : 'finance'
    if (home || path === '/play' || famous) {
      const day = url.searchParams.get('day') || today
      const dates = archive(today, mode)
      if (dates.includes(day)) {
        // Only the generic first clue can be prefetched. Moves and saved
        // games never enter this response or a shared CDN cache.
        const ttl = Math.min(90, Math.floor((nextReset(now) - Date.now()) / 1000) - 3)
        const cache = path === '/play' && !url.search && ttl > 0
          ? 'private, max-age=' + ttl + ', must-revalidate' : 'no-store'
        const initial = play(day, [], today, mode)
        const practice = url.searchParams.get('practice') === '1'
        const data = JSON.stringify({ initial, dates, today, practice }).replaceAll('<', '\\u003c')
        const html = await readFile(new URL('index.html', base), 'utf8')
        const dated = url.searchParams.has('day')
        const canonical = origin + gameLink(mode, dated ? day : undefined)
        const title = famous ? 'Shortlist Famous | Daily celebrity and president quiz' + (dated ? ' for ' + day : '') : dated
          ? 'Shortlist #' + issue(day, mode) + ' | Finance puzzle for ' + day
          : 'Shortlist | The daily finance résumé game'
        const description = famous ? 'Guess a president, musician, athlete or screen star from five clues. Try the free name hints whenever you get stuck.' : dated
          ? 'Play Shortlist for ' +
            day +
            '. Use five career clues to identify a finance leader with three names to choose from on the last clue.'
          : 'Guess the mystery finance executive from five career clues. Start with their education, follow the job changes and see how early you can name them.'
        return send(
          200,
          html
            .replaceAll('%ORIGIN%', origin)
            .replaceAll('%CANONICAL%', canonical)
            .replaceAll('%TITLE%', title)
            .replaceAll('%DESCRIPTION%', description)
            .replaceAll('%HARBOR%', mode === 'famous' ? 'famous' : 'finance')
            .replace('%HEADER%', header(!dated || day === today, mode))
            .replace('%FOOTER%', () => footer({ playing: true, marks: markNotices(initial) }))
            .replace('%BOARD%', () => board(initial, today, 0, practice, false))
            .replace('%DATA%', () => data),
          'text/html', cache,
        )
      }
    }
    // Keep licensing information available at first display without sending
    // identifying titles or source URLs inside the unsolved puzzle.
    if (path.startsWith('/artwork/')) {
      const file = path.slice('/artwork/'.length)
      if (Object.hasOwn(markCredits, file)) {
        const { author, source, terms, licenseUrl, note } = markCredits[file]
        res.setHeader('X-Robots-Tag', 'noindex, nofollow')
        return send(200, creditPage({
          file, title: associated[artwork[file][0]] || artwork[file][0], author, url: source, license: terms, licenseUrl, changes: note,
        }, true))
      }
    }
    if (path.startsWith('/credits/')) {
      const photo = credits.get(path.slice('/credits/'.length))
      if (photo) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow')
        return send(200, creditPage(photo))
      }
    }
    const photoPath = '/assets/portraits/'
    const knownPhoto = path.startsWith(photoPath) && credits.has(path.slice(photoPath.length))
    const knownMark = markPaths.has(path)
    if (knownPhoto || knownMark || staticPaths.has(path)) {
      try {
        const data = await readAsset(path)
        if (knownMark || knownPhoto) res.setHeader('X-Robots-Tag', 'noindex')
        if (knownMark && Object.hasOwn(markCredits, path.slice('/assets/marks/'.length)))
          res.setHeader('Link', '</artwork/' + path.slice('/assets/marks/'.length) + '>; rel="describedby"')
        if (knownPhoto) {
          res.setHeader('Link', `</credits/${path.slice(photoPath.length)}>; rel="describedby"`)
        }
        return send(200, data, types[extname(path)], 'no-cache')
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
      }
    }
    const missing = await readFile(new URL('404.html', base), 'utf8')
    const date = url.searchParams.get('day')
    const expired = (home || path === '/play' || famous) && /^\d{4}-\d{2}-\d{2}$/.test(date)
      && new Date(date).toJSON()?.slice(0,10) === date && date < archive(today, mode).at(-1)
    const page = expired ? missing.replaceAll('Page unavailable', 'Puzzle unavailable')
      .replace('We couldn’t find this page.', 'This puzzle is outside the archive.') : missing
    const recovery = famous ? page.replaceAll('/play#', '/famous#')
      .replace('last 30 editions', 'last 30 Famous puzzles')
      .replace('executive or play a recent finance puzzle', 'famous person or play a recent puzzle') : page
    return send(404, recovery.replaceAll('%ORIGIN%', origin).replace('%FOOTER%', footer()))
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof RangeError)
      return send(400, 'Invalid round.', 'text/plain')
    console.error(error)
    send(500, 'Could not open this profile.', 'text/plain')
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createGameServer().listen(port, host, () => console.log(`Shortlist at ${origin}/`))
}
