import { issue, STAGES } from './rules.mjs'

const ink = '#102b51', cream = '#fff9eb', blue = '#164ebc', gold = '#ffbf37', red = '#b93721'
const display = 'Fraunces, Georgia, serif', sans = '"Instrument Sans", system-ui, sans-serif'

async function artwork(file) {
  const image = new Image()
  image.src = new URL('./assets/' + file, import.meta.url).href
  await image.decode()
  return image
}

function punch(ctx, x, state) {
  ctx.save()
  ctx.translate(x, 467)
  ctx.beginPath()
  ctx.roundRect(-55, -55, 110, 110, 18)
  if (state === 'empty') {
    ctx.lineWidth = 4
    ctx.setLineDash([9, 7])
    ctx.strokeStyle = '#8191a5'
    ctx.stroke()
  } else {
    ctx.fillStyle = { miss: red, pass: blue, hit: '#087650' }[state]
    ctx.fill()
    ctx.lineWidth = 13
    ctx.lineJoin = ctx.lineCap = 'round'
    ctx.strokeStyle = cream
    ctx.stroke(new Path2D({
      miss: 'M-21 -21L21 21M-21 21L21 -21',
      pass: 'M-27 -21L-6 0L-27 21M6 -21L27 0L6 21',
      hit: 'M-28 1L-9 21L29 -22',
    }[state]))
  }
  ctx.restore()
}

let materials
export function prepareTicket(mode) {
  return materials ??= Promise.all([
    artwork((mode === 'famous' ? 'famous' : 'finance')+'-harbor.webp'), artwork('ferry.svg'), artwork('print.webp'),
    document.fonts.load('680 150px Fraunces'),
    document.fonts.load('700 42px "Instrument Sans"'),
  ]).catch(error => {
    materials = undefined
    throw error
  })
}

// No names appear on the shareable ticket.
export async function drawTicket(canvas, round) {
  const [harbor, ferry, paper] = await prepareTicket(round.mode)
  canvas.width = 1200
  canvas.height = 780
  const ctx = canvas.getContext('2d')
  const date = new Date(round.day + 'T12:00Z').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
  function label(text, x, y, size, width, family = sans, color = ink, tracking = 0) {
    ctx.font = (family === display ? '680 ' : '700 ') + size + 'px ' + family
    ctx.letterSpacing = tracking + 'px'
    ctx.textAlign = 'center'
    ctx.fillStyle = color
    ctx.fillText(text, x, y, width)
  }
  function rule(x, y, width, height = 3, color = ink) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, width, height)
  }
  function disk(x, y, r, fill, stroke = 0) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    if (stroke) {
      ctx.lineWidth = stroke
      ctx.strokeStyle = fill
      ctx.stroke()
    } else {
      ctx.fillStyle = fill
      ctx.fill()
    }
  }

  rule(0, 0, 1200, 780)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(24, 24, 1152, 732, 26)
  ctx.clip()
  rule(24, 24, 836, 732, cream)
  rule(860, 24, 316, 732, gold)

  // Engraved harbor panorama and ferry in the foreground.
  // The boat docks at the final punch. The printed image never contains
  // an answer, personal photograph or the years shown on the game board.
  ctx.drawImage(harbor, 48, 543, 788, 186)
  const berth = round.moves.length - 1
  for (let i=0; i<STAGES; ++i) {
    const x = 166 + i * 138
    if (i === berth) ctx.drawImage(ferry, x-73, 652, 146, 51)
    disk(x,714,6,i<=berth?gold:cream)
    disk(x,714,6,ink,2)
  }
  ctx.strokeStyle = ink
  ctx.lineWidth = 5
  ctx.strokeRect(48, 48, 788, 683)
  ctx.lineWidth = 2
  ctx.strokeRect(886, 48, 264, 683)
  rule(48, 146, 788)
  rule(48, 154, 788, 1)
  rule(425, 48, 2, 98)
  label((round.mode === 'famous' ? 'FAMOUS #' : 'FINANCE #') + issue(round.day, round.mode), 237, 113, 41, 327, sans, blue, 1)
  label(date.toUpperCase(), 630, 113, 41, 364, sans, ink, 1)
  label('Shortlist', 442, 302, 160, 715, display, ink, -7)
  ctx.fillStyle = gold
  ctx.fill(new Path2D('M438 323Q590 305 739 311L758 320L723 319L729 325Q574 322 450 334L458 330Z'))
  const count = round.moves.length
  const verdict = round.won ? 'Solved in ' + count + (count === 1 ? ' clue' : ' clues') : 'Unsolved'
  label(verdict + (round.guided ? ' · Hints' : ''), 442, 380, 47, 638)
  if (!round.guided) {
    rule(83, 364, 91, 3, blue)
    rule(710, 364, 91, 3, blue)
  }
  for (let i = 0; i < STAGES; i++) {
    const state = i >= count ? 'empty' : !round.moves[i] ? 'pass' :
      round.won && i === count - 1 ? 'hit' : 'miss'
    punch(ctx, 166 + i * 138, state)
  }

  // Detachable score stub.
  label('POINTS', 1018, 141, 39, 213, sans, ink, 5)
  rule(912, 168, 212)
  label(String(Number(round.points)), 1018, 305, 145, 233, display, ink, -6)
  rule(912, 340, 212)
  label('/ 100', 1018, 407, 56, 202, sans, ink, 1)

  ctx.save()
  ctx.translate(1018, 572)
  ctx.rotate(-0.17)
  disk(0, 0, 115, cream)
  disk(0, 0, 112, red, 6)
  disk(0, 0, 102, red, 2)
  disk(0, 0, 69, red, 3)
  for (const [word, direction] of [[round.mode === 'famous' ? 'FAMOUS' : 'FINANCE', 1], ['EDITION', -1]]) {
    for (let i = 0; i < word.length; i++) {
      ctx.save()
      ctx.rotate(direction * (i - (word.length - 1) / 2) * 0.286)
      label(word[i], 0, 9 - 85 * direction, 27, 24, sans, red)
      ctx.restore()
    }
  }
  for (const x of [-85, 85]) disk(x, 0, 6, red)
  disk(0, -34, 11, red, 7)
  ctx.lineCap = 'round'
  ctx.lineWidth = 8
  ctx.stroke(new Path2D('M0 -23V45M-23 -13H23M-45 9Q-43 34 0 45Q43 34 45 9M-48 24L-45 9L-31 17M48 24L45 9L31 17'))
  ctx.restore()

  ctx.globalCompositeOperation = 'multiply'
  ctx.globalAlpha = 0.26
  ctx.fillStyle = ctx.createPattern(paper, 'repeat')
  ctx.fillRect(0, 0, 1200, 780)
  ctx.restore()

  for (const y of [24, 756]) disk(860, y, 31, ink)
  for (let y = 66; y <= 714; y += 18) disk(860, y, 4, ink)
  for (const x of [24, 1176]) disk(x, 390, 16, ink)
}
