import { markFile } from './marks.mjs'

const paths = {
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5v-1a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  calendar:
    '<rect width="18" height="17" x="3" y="5" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 18h1m3 0h1"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9q0 2 2 2h10q2 0 2-2V9m-9 4h4"/>',
  stats:
    '<rect width="4" height="10" x="2.5" y="10" rx="1.2"/><rect width="4" height="17" x="10" y="3" rx="1.2"/><rect width="4" height="13" x="17.5" y="7" rx="1.2"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.6 2.55c-1 .61-1.6.95-1.6 2.15M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 7v5l3.4 2.1"/>',
  cap: '<path d="M2 9 12 4l10 5-10 5ZM5.8 11v5q6 5.5 12.4 0v-5M22 9v6"/>',
  job: '<rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 13v3"/>',
  lock: '<rect x="4.8" y="10" width="14.4" height="11" rx="2.5"/><path d="M7.7 10V7a4.3 4.3 0 1 1 8.6 0v3M12 15v1.4"/>',
  search: '<circle cx="10.6" cy="10.6" r="7.6"/><path d="m16.3 16.3 4.8 4.8"/>',
  enter: '<path d="M20 5v8a2 2 0 0 1-2 2H4m5-5-5 5 5 5"/>',
  next: '<path d="m5 6 6 6-6 6m8-12 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  share: '<path d="M12 15V2m-5 5 5-5 5 5M7 11H4v9q0 1 2 1h12q2 0 2-1v-9h-3"/>',
  ext: '<path d="M6 18 18 6M7 6h11v11"/>',
  flame:
    '<g stroke="none"><path fill="#ff7323" d="M5.3 9.3c1.2.8 2.1 2.4 2.3 3.2C11 9 8.3 5 13 1c-.4 4.5 7.7 7.6 7.7 13.8 0 4.5-3.6 8.2-8.7 8.2-5.5 0-8.7-4.1-8.7-8 .1-2.5 1.1-4.2 2-5.7Z"/><path fill="#ffb120" d="M12.6 7c.5 5.4-6.1 7.7-5.9 11.1.2 2.9 2 4.9 5.3 4.9s6-2.9 5.3-6.3c-.6-3.2-2.2-6.9-4.7-9.7Z"/><path fill="#ffe895" d="M12 23c-1.8 0-3-1.4-3-3.1.2-2.1 2.4-3.4 3.4-5.8 1.5 2 2.6 3.3 2.6 5.5C15 21.5 13.7 23 12 23Z"/></g>',
  coin: '<g stroke="none"><circle fill="#df8e04" cx="12" cy="12.7" r="10.8"/><circle fill="#ffca30" cx="12" cy="11.5" r="10.7"/><circle fill="#ed9805" cx="12" cy="11.5" r="8.2"/><circle fill="#ffb409" cx="12.5" cy="12.3" r="7.6"/><path fill="#fff5bb" d="m12 5.5 1.94 3.8 4.11.6-2.98 3 .67 4.11L12 15.1l-3.75 1.9.7-4.1-3-3 4.13-.6Z"/><path d="M3.6 9A8.7 8.7 0 0 1 11 2.6" stroke="#fff8ad" stroke-width="1.6"/></g>',
}
export function icon(name, size = 20) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
}

// These typeset abbreviations are distinct from verified brand art. They
// depend only on the label already on screen, never the unrevealed employer.
const shorthand = new Map(Object.entries({
  'Harvard Business School': 'HBS', 'Harvard Law School': 'HLS', 'Harvard University': 'HU',
  'Federal Reserve Board': 'FRB', 'Federal Open Market Committee': 'FOMC',
  'U.S. Department of the Treasury': 'UST', 'U.S. Senate': 'US', 'U.S. Navy': 'USN',
  'U.S. House of Representatives': 'US', 'U.S. Department of Defense': 'DoD',
  'The Wharton School': 'WS', 'University of Oxford': 'OX', 'University of Cambridge': 'CAM',
  'University of Southern California': 'USC', 'Stanford Graduate School of Business': 'GSB',
  'Duke University, Fuqua School of Business': 'FSB', 'LinkedIn': 'LI',
  'World Health Organization': 'WHO', 'United Nations': 'UN',
  'New York Stock Exchange': 'NYSE', 'European Parliament': 'EP',
}))
function abbreviation(org) {
  if (shorthand.has(org)) return shorthand.get(org)
  const words = org.replaceAll('’', '').match(/[\p{L}\p{N}]+/gu) || []
  const main = words.filter(w => !/^(the|of|a|and|in|for|at|on|de|la|to|inc|ltd|llc)$/i.test(w))
  const parts = main.length ? main : words
  if (parts.length === 1) {
    const word = parts[0]
    const capitals = word.match(/[\p{Lu}0-9]/gu)
    if (capitals?.length > 1) return capitals.slice(0,4).join('')
    return word.slice(0, 2).toUpperCase()
  }
  return parts.slice(0, 3).map(w => w[0]).join('').toUpperCase()
}

export function orgMark(org, school = false, compact = false) {
  const file = markFile(org, compact)
  if (file) {
    const wide = ['donaldson-lufkin-jenrette.png','salomon-brothers.png'].includes(file)
    const alternate = wide ? orgMark(org, school, true).replace('class="org-mark"', 'class="org-mark phone-mark"') : ''
    return `<img class="org-mark" src="/assets/marks/${file}" alt="" aria-hidden="true" width="48" height="48" decoding="async">${alternate}`
  }
  const short = abbreviation(org)
  const hue = Array.from(org).reduce((n, ch) => (n * 31 + ch.codePointAt(0)) % 6, 0)
  return `<span class="org-mark" data-short="${short}" data-tone="${hue}" data-letters="${short.length}" aria-hidden="true"></span>`
}

// The minted side of the field hint.
export function engraving(field) {
  const ink = '#102b46'
  const line = (d, w = 3) => `<path d="${d}" stroke-width="${w}"/>`
  const solid = d => `<path d="${d}" stroke="none" fill="${ink}" fill-rule="evenodd"/>`
  const oval = (x,y,r,h = r,filled = false) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}"${filled ? ` fill="${ink}" stroke="none"` : ''}/>`
  const twinkle = (x,y,s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${solid('M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z')}</g>`
  const star = solid('M32 19L36 27L45 28L38 35L40 44L32 39L24 44L26 35L19 28L28 27Z')
  const stack = (x,n) => {
    const y = 50 - 5*n
    return oval(x,y,6,2.5) + line(`M${x-6} ${y}V50M${x+6} ${y}V50`, 2.5) +
      Array.from({length:n},(_,i) => line(`M${x-6} ${50-i*5}a6 2.5 0 0 0 12 0`,2)).join('')
  }
  const bank = line('M9 24L32 10L55 24ZM13 47H51M9 52H55') +
    solid('M14 28H19V44H14ZM24 28H29V44H24ZM35 28H40V44H35ZM45 28H50V44H45Z')
  const chip = line('M16 16H48V48H16ZM22 10V16M32 10V16M42 10V16M22 48V54M32 48V54M42 48V54M10 22H16M10 32H16M10 42H16M48 22H54M48 32H54M48 42H54')
  const screen = line('M14 17H50Q55 17 55 22V44Q55 49 50 49H14Q9 49 9 44V22Q9 17 14 17ZM19 50L16 54M45 50L48 54')
  const art = {
    'economics': () => stack(15,2)+stack(32,4)+stack(49,5)+line('M10 31L24 19L33 22L49 9M42 9H49V15',3.5),
    'banking': () => bank+oval(32,18,3,3,true),
    'central banking': () => bank+solid('M32 13L34 17L39 17L35 20L36 23L32 21L28 23L29 20L25 17L30 17Z'),
    'investment banking': () => line('M9 51H55M13 46H51M11 31L24 19L33 23L50 10M40 10H50V19')+solid('M14 34H21V43H14ZM29 29H36V43H29ZM44 24H51V43H44Z'),
    'venture capital': () => line('M23 35Q20 18 32 7Q44 18 41 35L38 40H26ZM22 26Q12 31 13 43L23 38M42 26Q52 31 51 43L41 38M26 45H38') + oval(32,24,4)+solid('M28 48H36L32 58Z')+twinkle(49,17,.7)+twinkle(14,20,.6),
    'financial technology': () => chip+oval(32,32,10)+solid('M32 24L37 32L32 40L27 32Z'),
    'technology investing': () => chip+line('M22 40L29 31L34 35L42 24M34 24H42V32'),
    'impact investing': () => oval(32,48,16,4)+line('M32 47V30M32 38Q13 38 11 20Q31 20 32 38ZM32 32Q30 12 53 10Q52 30 32 32Z')+line('M32 32L44 20M32 38L20 28',2)+twinkle(22,12,.65),
    'value investing': () => oval(27,27,17)+line('M40 40L52 52',7)+line('M17 25L22 20H32L37 25L27 37ZM17 25H37M25 21L23 25L27 37L31 25L29 21',2),
    'international finance': () => oval(32,32,22)+oval(32,32,10,22)+line('M10 32H54M14 20Q32 27 50 20M14 44Q32 37 50 44',2.4),
    'hedge funds': () => line('M32 9Q41 16 52 16Q52 43 32 55Q12 43 12 16Q23 16 32 9ZM20 36L27 28L33 33L44 22M35 22H44V31'),
    'investment management': () => line('M28 13A21 21 0 1 0 51 36H28ZM28 36L43 51')+solid('M33 8A23 23 0 0 1 56 31H33Z'),
    'financial services': () => line('M11 23L46 13V22M13 22H49Q53 22 53 26V31M53 42V46Q53 50 49 50H15Q10 50 10 45V25Q10 22 13 22M54 31H41A5.5 5.5 0 0 0 41 42H54Z')+oval(42,36.5,2,2,true)+line('M16 28H28',2),
    'private equity': () => line('M12 27H52V50H12ZM20 27V21A12 12 0 0 1 44 21V27M26 27V21A6 6 0 0 1 38 21V27')+oval(32,36,4,4,true)+line('M32 38V44',4),
    'activist investing': () => line('M10 26H22L45 14V46L22 36H10ZM22 26V36M15 37L19 49H27L23 37M52 30H57M51 22L55 19M51 38L55 41')+line('M39 22V38',2),
    'financial policy': () => line('M32 14V49M21 52H43M11 20L53 14M16 20L7 37H25L16 20M48 15L39 32H57L48 15',2.5)+solid('M6 37H26A10 8 0 0 1 6 37ZM38 32H58A10 8 0 0 1 38 32Z')+oval(32,12,4,4,true),
    'music': () => solid('M20 17L49 10V42H45V22L24 27V48H20ZM24 20V23L45 18V15Z')+
      '<g transform="rotate(-23 16 48)">'+oval(16,48,8.5,5.8,true)+'</g><g transform="rotate(-23 41 42)">'+oval(41,42,8.5,5.8,true)+'</g>'+twinkle(11,26,.85)+twinkle(55,32,.6),
    'basketball': () => '<g transform="rotate(-32 32 32)">'+oval(32,32,22)+line('M10 32H54M32 10V54M17 16Q35 32 17 48M47 16Q29 32 47 48',2.7)+'</g>',
    'football': () => oval(32,32,22)+solid('M32 22L42 29L38 40H26L22 29ZM24 12L32 17L40 12L32 10ZM11 26L18 31L14 40H12ZM53 26L46 31L50 40H52ZM18 49L23 44L32 51L41 44L46 49L32 54Z')+line('M32 17V22M16 31L23 29M48 31L41 29M23 45L27 39M41 45L37 39',2.2),
    'gymnastics': () => oval(32,17,5,5,true)+line('M11 11Q32 43 53 11M32 27V38M10 49L32 38L54 49',4)+solid('M25 27H39L35 40H29Z')+twinkle(12,31,.7)+twinkle(52,31,.7),
    'track and field': () => oval(45,14,5,5,true)+line('M17 30L26 19L39 23L45 33L55 28M38 24L28 37L40 41L33 54M28 37L20 46H9',4)+line('M9 25H15M6 37H19',2.4),
    'tennis': () => '<g transform="rotate(42 32 32)">'+oval(32,22,14,17)+line('M21 33L32 47L43 33M32 46V61',3)+line('M32 50V60',6)+line('M26 12V32M32 8V36M38 12V32M23 15H41M21 22H43M23 29H41',1.7)+'</g>'+oval(17,19,6)+line('M13 15Q15 21 21 23',1.7),
    'film': () => oval(30,31,21)+oval(30,31,2.5,2.5,true)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 30 31)">${oval(30,19,5,5,true)}</g>`).join('')+line('M30 52H54'),
    'television': () => screen+line('M23 9L32 17L41 9M41 23H15V43H41Z',2.5)+oval(48,28,2.6,2.6,true)+oval(48,37,2.6,2.6,true),
    'film and television': () => screen+solid('M26 23L42 33L26 43Z')+line('M23 9L32 17L41 9'),
    'sports and film': () => line('M16 14H48V25Q48 42 32 42Q16 42 16 25ZM15 19H7Q7 33 18 33M49 19H57Q57 33 46 33M32 43V50M22 53H42')+solid('M29 20L40 27L29 34Z'),
    'public service': () => line('M9 51H55M12 46H52M11 26H53M15 22Q16 10 32 10Q48 10 49 22ZM32 6V10M23 22Q24 11 32 10Q40 11 41 22',2.5)+solid('M14 30H19V43H14ZM45 30H50V43H45ZM25 43V37A7 7 0 0 1 39 37V43Z'),
    'education': () => line('M6 24L32 12L58 24L32 36ZM16 30V42Q32 54 48 42V30M54 27V42M52 46L54 41L56 46')+oval(32,24,4,2.5,true)
  }
  const key = String(field).trim().toLowerCase()
  const draw = Object.hasOwn(art, key) ? art[key] : () => star
  return `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${draw()}</svg>`
}
