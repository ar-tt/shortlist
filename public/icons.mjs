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
