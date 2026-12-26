import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { archive, play } from './game.mjs'
import { gameDay, edition } from './public/rules.mjs'
import { board, header } from './public/view.mjs'
import { marks } from './public/marks.mjs'
import portraits from './content/portraits.mjs'
import { creditPage } from './credit-page.mjs'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4407)
const origin = new URL(process.env.SITE_URL || `http://${host}:${port}`).origin
const base = new URL('./public/', import.meta.url)
const credits = new Map(Object.values(portraits).map((photo) => [photo.file, photo]))
const markPaths = new Set(Object.values(marks).map((file) => '/assets/marks/' + file))
const vendor = new Map([
  ['/gsap.min.js', '../node_modules/gsap/dist/gsap.min.js'],
  ['/three.module.js', '../node_modules/three/build/three.module.js'],
  ['/three.core.js', '../node_modules/three/build/three.core.js'],
])
const modules = new Set([
  '/app.mjs',
  '/icons.mjs',
  '/marks.mjs',
  '/view.mjs',
  '/rules.mjs',
  '/landing.mjs',
  '/scene.mjs',
  '/style.css',
  '/landing.css',
])
const art = new Set([
  'mark.svg',
  'touch.png',
  'deck.webp',
  'mystery.svg',
  'skyline-880.webp',
  'skyline-1540.webp',
  'share.png',
  'font.css',
  'OFL.txt',
])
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
}

export function createGameServer() {
  return createServer(async (req, res) => {
    function send(status, data, type = 'text/html', cache = 'no-store') {
      res.writeHead(status, {
        'Content-Type': type.startsWith('image/') ? type : type + '; charset=utf-8',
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
      const today = gameDay()
      if (path === '/round' && req.method === 'POST') {
        let body = ''
        req.setEncoding('utf8')
        for await (const piece of req) {
          body += piece
          if (body.length > 2048) return send(413, 'Too large', 'text/plain')
        }
        const { day, moves } = JSON.parse(body) ?? {}
        try {
          return send(200, JSON.stringify(play(day, moves, today)), 'application/json')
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
            .replaceAll('%DAY%', today)
            .replace('%DATE%', date)
            .replace('%EDITION%', edition(today)),
        )
      }
      if (home || path === '/play') {
        const day = url.searchParams.get('day') || today
        const dates = archive(today)
        if (dates.includes(day)) {
          const initial = play(day, [], today)
          const practice = url.searchParams.get('practice') === '1'
          const data = JSON.stringify({ initial, dates, today, practice }).replaceAll('<', '\\u003c')
          const html = await readFile(new URL('index.html', base), 'utf8')
          const dated = url.searchParams.has('day')
          const canonical = origin + (dated ? '/?day=' + day : '/play')
          const title = dated
            ? 'Shortlist #' + edition(day) + ' | Finance puzzle for ' + day
            : 'Shortlist | The daily finance résumé game'
          const description = dated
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
              .replace('%HEADER%', header(!dated || day === today))
              .replace('%BOARD%', () => board(initial, today, 0, practice))
              .replace('%DATA%', () => data),
          )
        }
      }
      // Keep licensing information available at first display without sending
      // identifying titles or source URLs inside the unsolved puzzle.
      if (path.startsWith('/credits/')) {
        const photo = credits.get(path.slice('/credits/'.length))
        if (photo) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow')
          return send(200, creditPage(photo))
        }
      }
      const photoPath = '/assets/portraits/'
      const knownPhoto = path.startsWith(photoPath) && credits.has(path.slice(photoPath.length))
      const knownArt = path.startsWith('/assets/') && art.has(path.slice('/assets/'.length))
      const knownMark = markPaths.has(path)
      if (knownPhoto || knownArt || knownMark || modules.has(path) || vendor.has(path)) {
        const file = new URL(vendor.get(path) || path.slice(1), base)
        try {
          let data = await readFile(file)
          if (path.startsWith('/three.')) {
            const license = await readFile(new URL('../node_modules/three/LICENSE', base), 'utf8')
            data = Buffer.concat([Buffer.from('/*!\n' + license + '\n*/\n'), data])
          }
          if (knownMark || knownPhoto) res.setHeader('X-Robots-Tag', 'noindex')
          if (knownPhoto) {
            res.setHeader('Link', `</credits/${path.slice(photoPath.length)}>; rel="describedby"`)
          }
          return send(200, data, types[extname(path)], 'no-cache')
        } catch (error) {
          if (error.code !== 'ENOENT') throw error
        }
      }
      const missing = await readFile(new URL('404.html', base), 'utf8')
      return send(404, missing.replaceAll('%ORIGIN%', origin))
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof RangeError)
        return send(400, 'Invalid round.', 'text/plain')
      console.error(error)
      send(500, 'Could not open this profile.', 'text/plain')
    }
  })
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createGameServer().listen(port, host, () => console.log(`Shortlist at ${origin}/`))
}
