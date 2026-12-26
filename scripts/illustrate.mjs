// New York Harbor. Original panorama and ferry, drawn in SVG.
// Run `node scripts/illustrate.mjs` to regenerate both assets, with no runtime dependencies.
import { writeFileSync } from 'node:fs'
const midnight = '0d2b55',
  blue = '164fc1',
  corn = '638fd1',
  ice = 'b1cfdf',
  gold = 'ffb631',
  paper = 'fbf6e9'
const n = (x) => Math.round(10 * x) / 10
const paint = (c) => (c === '-' ? 'none' : c.startsWith('@') ? `url(#${c.slice(1)})` : `#${c}`)
let drawing = '',
  state = 482599
const put = (str) => {
  drawing += str
}
const random = (lo, hi) => {
  state = (1664525 * state + 1013904223) >>> 0
  return Math.floor(lo + ((hi - lo + 1) * state) / 4294967296)
}
const path = (c, d, stroke, w) =>
  put(
    `<path fill="${paint(c)}"${stroke ? ` stroke="${paint(stroke)}" stroke-width="${w}"` : ''} d="${d}"/>`,
  )
const ink = (c, w, d) => path('-', d, c, w)
const box = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`
const rect = (c, x, y, w, h) => path(c, box(x, y, w, h))
const circle = (c, x, y, r) => put(`<circle fill="${paint(c)}" cx="${x}" cy="${y}" r="${r}"/>`)
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('')
const group = (x = 0, y = 0, s = 1, more = '') =>
  put(`<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}"${more}>`)
const end = () => put('</g>')
const use = (id, x, y, s = 1) =>
  put(
    `<use xlink:href="#${id}" transform="translate(${n(x)} ${n(y)})${s === 1 ? '' : ` scale(${s})`}"/>`,
  )
const pattern = (id, w, h, fn) => {
  put(`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">`)
  fn()
  put('</pattern>')
}
const start = (w, h, title) => {
  drawing = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>${title}</title>`
}
function definePlates() {
  put('<defs>')
  pattern('engrave', 5, 5, () => ink(midnight, 0.8, 'M-1 1l3-3M-1 6l7-7M4 6l2-2'))
  pattern('shade', 3, 3, () => ink(blue, 0.7, 'M-1 1l3-3M-1 4l5-5M2 4l2-2'))
  pattern('brick', 10, 6, () => ink(midnight, 0.5, 'M0 0H10M0 3H10M2 0V3M7 3V6'))
  pattern('water', 8, 4, () => path(paper, 'M0 0h5v.6H0ZM5 2h3v.5H5Z'))
  for (const [id, c, w, h, d] of [
    ['s', corn, 4, 5, 1.6],
    ['q', blue, 4, 5, 1.5],
    ['b', ice, 4, 6, 1.8],
    ['v', midnight, 4, 6, 2],
    ['k', midnight, 6, 7, 3.5],
    ['w', paper, 6, 7, 2],
    ['u', corn, 5, 7, 2.2],
    ['t', midnight, 3, 4, 1.6],
  ])
    pattern(id, w, h, () => rect(c, 0, 0, d, h - 2))
  put('<g id="gull">')
  path(midnight, 'M-13-5Q-4-5 0 0Q2-5 11-7Q3-3 1 2L-1 2Q-5-3-13-5')
  put('</g><g id="tank">')
  path(midnight, 'M0 2V-2H1V-12H-1L7-18L15-12H13V-2H14V1H12V8H10V1H4V8H2V2Z')
  path(corn, 'M1-12L7-17L5-12ZM2-11H5V-2H2Z')
  ink(ice, 0.6, 'M1-10H8M1-5H8M1-3H8')
  ink(midnight, 1, 'M3 1L11 7M11 1L3 7')
  put('</g><g id="roof">')
  path(midnight, 'M0 0H9V-3H10V-11H12V-2H15V-5H19V-7H20V-5H23V-2H28V0H47V-1H52V-3H59V-1H63V1H0Z')
  put('</g></defs>')
}
function atmosphere() {
  group(1010, 156)
  circle(gold, 0, 0, 66)
  // A few dry rolling cuts break up the edge of the solar disc.
  path(
    paper,
    'M-57-37l44 1-44 1Zm111 8-27 1 29 .4ZM-69-9l68 1.2-68 .4ZM68 5L12 6l56 1ZM-62 24l80 1.5-80 .4ZM-58 33h116l-35 1.4h-81ZM-54 40h110v2H-54ZM-49 47h98v2H-49ZM-39 53H40v3H-39ZM-31 59H30v3H-31Z',
  )
  end()
  path(gold, 'M887 148l64-1v2ZM1070 162v-2l41 1ZM924 189l36-1v2Z')
  // Wind-scoured cumulus. Thin tails leave the paper above the print untouched.
  path(
    ice,
    'M276 120l66-3q12-10 30-8q23-30 62-7q14-5 29 6l40 2-71 1q-16-9-33-5l-16 8h-30l19 3 83 2ZM412 128l115-3 29 2ZM667 172l80-3q10-6 26-5q19-23 53-8q16-6 30 5l55 3-92 1-36 3 44 3ZM863 181l79-1 30 2ZM1479 82l42-2q14-15 30-11q19-21 58-10v16h-42l-20 3 53 3ZM-3 70q17-21 45-7q10-3 24 4l32 2-48 2-24-2L0 74Z',
  )
  path(ice, 'M446 116h83l-42 2ZM813 177h81l-51 1.5ZM1503 89h67l-19 1.5ZM63 76h49l-24 1.3Z')
  for (const [x, y, s] of [
    [280, 57, 0.85],
    [306, 68, 0.53],
    [326, 48, 0.63],
    [866, 111, 0.8],
    [891, 97, 0.5],
    [903, 122, 0.66],
    [1057, 76, 0.68],
    [1086, 59, 0.98],
    [1488, 37, 0.51],
  ])
    use('gull', x, y, s)
}
// Far shore. Let building footprints overlap so the rooflines remain continuous.
function horizon(layer) {
  const far = layer === 0,
    c = far ? ice : corn
  let roof = '',
    details = '',
    grids = ''
  for (let x = -10; x < 1600;) {
    const w = random(9, far ? 25 : 31)
    const k = x < 260 ? 0.78 : x < 500 ? 0.43 : x < 930 ? 0.1 + Math.abs(x - 725) / 2100 : 0.72
    const y =
      251 -
      random(8, far ? 41 : 26) -
      Math.round(k * random(25, far ? 110 : 70)) +
      (x > 968 && x < 1075 ? 20 : 0)
    const h = random(2, 7)
    roof += `M${x} 255V${y}h3v-${h}h${w - 6}v${h}h3V255Z`
    if (random(1, 3) === 1) roof += `M${x + 4} ${y - h}v-5h3v5Zm4 0v-${random(6, 14)}h1v12Z`
    if (random(1, 2) === 1) grids += box(x + 2, y + 2, w - 6, 253 - y)
    details += box(x + w - 4, y, 3, 254 - y)
    x += w - 1
  }
  path(c, roof)
  put('<g opacity=".32">')
  path(far ? '@s' : '@q', grids)
  path(far ? corn : blue, details)
  end()
}

// A front in sun and a narrow return in shadow. Glazing and masonry use
// separate plates so the lit windows can break the rhythm in each facade.
function block(x, y, w, bottom = 252, tone = 0, style = 0) {
  if (bottom - y < 9) return
  const [face, faceGrid, side, sideGrid] = [
    [blue, '@b', midnight, '@u'],
    [corn, '@v', midnight, '@q'],
    [ice, '@q', blue, '@v'],
    [midnight, '@u', blue, '@t'],
    [paper, '@k', blue, '@v'],
    [corn, '@b', blue, '@q'],
  ][tone]
  const f = Math.floor(w * 0.67),
    h = bottom - y
  group(x, y)
  rect(side, 0, 0, w, h)
  rect(face, 0, 1, f, h - 1)
  if (style === 1) {
    path(
      side,
      repeat(Math.floor((f - 2) / 4), (i) => box(2 + i * 4, 3, 2, h - 3)),
    )
    path(faceGrid, box(2, 4, f - 4, h - 6))
    rect(sideGrid, f + 1, 3, w - f - 2, h - 4)
  } else if (style === 2) {
    path(
      side,
      repeat(Math.floor(h / 6) - 1, (i) => box(1, 4 + i * 6, f - 2, 3)),
    )
    path(sideGrid, box(f + 1, 4, w - f - 2, h - 6))
  } else {
    rect(faceGrid, 2, 3, f - 3, h - 6)
    rect(sideGrid, f + 1, 3, w - f - 3, h - 6)
  }
  if (tone !== 5) {
    let lit = ''
    for (let k = 0; k < Math.floor((h * w) / 180); k++) {
      const xx = random(0, Math.floor((w - 6) / 4)) * 4 + 2
      const yy = random(0, Math.floor((h - 9) / 6)) * 6 + 4
      lit += box(xx, yy, 2.5, 3.6)
    }
    if (lit) path(gold, lit)
  }
  if (w >= 29) {
    path(side, `M-1 0h${w + 2}v2H-1ZM0 4H${w}v1H0Z`)
    rect(ice, -1, 0, f, 1)
  }
  end()
}
// Tapered office tower with a crown of successive setbacks.
function tower(x, y, w, t = 2, spire = true) {
  const a = Math.round(w / 4),
    b = Math.round(w / 2)
  if (spire) {
    group(x, y)
    path(t === 5 ? corn : midnight, `M-2 2V-8H-1V-17H1V-8H2V2L${a} 14H${-a}Z`)
    path(t === 5 ? ice : gold, `M0 0V14H-${a}Z`)
    end()
  }
  block(x - a, y + (spire ? 13 : 0), 2 * a, 248, t, 1)
  block(x - b + 4, y + 28, 2 * b - 8, 248, t, 1)
  block(x - b, y + 66, 2 * b, 248, t)
}
function empire() {
  group(1331, 4)
  // Antenna and mooring mast
  path(midnight, 'M-1 0H1V12H2V19H3V25H5V34H7V43H9V51H-9V43H-7V34H-5V25H-3V19H-2V12H-1Z')
  path(blue, 'M-4 27H0V33H-4ZM-6 35H0V42H-6ZM-8 44H1V50H-8Z')
  path(gold, 'M-4 26H0V29H-4ZM-6 35H0V37H-6ZM-8 44H-2V48H-8Z')
  path(
    midnight,
    'M-12 46H12V51H14V60H18V68H21V75H23V144H28V161H34V177H39V244H-39V177H-34V161H-28V144H-23V75H-21V68H-18V60H-14V51H-12Z',
  )
  path(
    blue,
    'M-11 47H3V52H5V61H8V69H10V76H11V145H13V162H16V178H21V243H-37V179H-32V163H-27V146H-22V77H-20V70H-17V61H-13V52H-11Z',
  )
  path(
    ice,
    'M-11 47H1V49H-11ZM-13 52H3V54H-13ZM-17 61H7V63H-17ZM-20 69H9V71H-20ZM-22 76H9V78H-22ZM-27 145H13V147H-27ZM-33 162H15V164H-33Z',
  )
  path(
    corn,
    'M-9 54H3V188H-9ZM-17 65H-11V190H-17ZM5 65H8V191H5ZM-22 80H-19V191H-22ZM-27 149H-24V192H-27ZM-32 166H-29V195H-32Z',
  )
  path(
    midnight,
    repeat(3, (i) => box(-8 + i * 4, 54, 2, 138)) +
      'M-16 64H-13V182H-16ZM-21 81H-20V194H-21ZM6 66H7V199H6Z',
  )
  path('@b', 'M-17 64H-11V179H-17ZM-8 54H3V183H-8ZM5 65H10V181H5Z')
  path('@q', 'M12 78H22V143H12ZM14 146H26V172H14Z')
  path(
    gold,
    'M-21 84H-19V92H-21ZM-16 101H-14V109H-16ZM-16 118H-14V122H-16ZM-8 80H-6V84H-8ZM-4 89H-2V94H-4ZM0 112H2V120H0ZM-4 136H-2V141H-4ZM6 96H8V100H6ZM13 80H15V85H13ZM18 123H20V127H18ZM13 158H15V164H13Z',
  )
  ink(midnight, 1, 'M-18 115H9M-18 131H10M-23 143H11M-27 159H13')
  end()
}
function chrysler() {
  group(1174, 54)
  path(
    midnight,
    'M-1 0H1L2 22Q12 34 14 46L20 57V69H24V117H29V196H-29V117H-24V69H-20V57L-14 46Q-13 36-2 22Z',
  )
  path(blue, 'M-1 13L1 26Q9 38 13 51L16 70V128H-17V56L-12 46Q-9 33-1 23Z')
  for (let i = 0; i < 5; i++) {
    const y = 22 + i * 8,
      w = 6 + i * 3.2
    path(ice, `M${-w} ${y + 18}Q${-w} ${y + 6} 0 ${y}Q${w} ${y + 6} ${w} ${y + 18}L0 ${y + 26}Z`)
    path(
      midnight,
      `M${-w + 1} ${y + 18}Q${-w + 1} ${y + 7} 0 ${y + 2}Q${w - 1} ${y + 7} ${w - 1} ${y + 18}L0 ${y + 27}Z`,
    )
    path(
      i < 3 ? paper : gold,
      `M-2 ${y + 4}H2L0 ${y + 10}Z` +
        (i > 0 ? `M-3 ${y + 6}l-3 3 4 3ZM3 ${y + 6}l3 3-4 3Z` : '') +
        (i > 2 ? `M-8 ${y + 10}l-3 3 6 2ZM8 ${y + 10}l3 3-6 2Z` : ''),
    )
  }
  path(blue, 'M-23 72L-12 76V70L-2 75V71L8 74V69L12 71V172H-23Z')
  path(corn, 'M-22 75L-16 77V176H-22ZM-10 74L-4 77V177H-10ZM0 76H6V171H0Z')
  path('@t', 'M-22 78H-5V179H-22ZM0 78H7V179H0Z')
  path('@u', 'M12 74H22V178H12Z')
  path(midnight, 'M-24 79L-30 70L-22 74V78ZM24 79L30 70L22 74V78ZM-26 97H24V101H-26Z')
  path(gold, 'M-21 86h2v6h-2ZM-7 81h2v3h-2ZM-2 90h2v4h-2ZM12 80h2v4h-2ZM-23 97H5V98H-23Z')
  end()
}
function financialDistrict() {
  // Distant silhouettes
  tower(71, 102, 44, 5)
  tower(354, 159, 30, 5, false)
  tower(833, 194, 23, 5, false)
  tower(948, 159, 35, 5)
  tower(1126, 114, 38, 5, false)
  tower(1226, 101, 46, 5, false)
  tower(1383, 110, 43, 5, true)
  tower(1517, 122, 61, 5, false)
  tower(1597, 87, 35, 5)
  horizon(1)
  tower(37, 146, 46, 2, false)
  tower(305, 181, 28, 5, false)
  tower(955, 186, 39, 2, false)
  tower(1097, 129, 46, 1)
  chrysler()
  tower(1260, 99, 48, 2, false)
  empire()
  tower(1431, 88, 58, 1)
  tower(1552, 114, 56, 0, false)
  for (const [x, y, w, t, s = 0, tank = false] of [
    [895, 224, 26, 5],
    [918, 211, 30, 2],
    [942, 228, 37, 0],
    [975, 203, 36, 3, 0, true],
    [1004, 217, 35, 1],
    [1033, 184, 28, 2, 2],
    [1053, 165, 38, 0, 1],
    [1082, 202, 46, 3],
    [1121, 158, 33, 2],
    [1145, 189, 49, 0, 2, true],
    [1184, 137, 46, 3, 1],
    [1220, 175, 35, 1],
    [1242, 134, 58, 0, 1],
    [1285, 173, 49, 3, 0, true],
    [1310, 197, 38, 2, 2],
    [1350, 151, 31, 4, 1],
    [1375, 128, 41, 3, 0, true],
    [1401, 173, 46, 1],
    [1438, 151, 48, 0, 1],
    [1474, 136, 34, 2, 2],
    [1495, 177, 49, 1, 0, true],
    [1533, 158, 45, 3, 1],
    [1572, 153, 50, 1, 2],
  ]) {
    if (tank) use('tank', x + 5, y - 5, 0.84)
    if (w > 42) use('roof', x + 3, y, 0.58)
    block(x, y, w, 252, t, s)
  }
}

function bridgeTower(x, y, s) {
  group(x, y, s)
  // The diagonal returns in the arches give the towers their apparent depth.
  const arch =
    'M-48 122L-44 13H31L36 122Z M-35 116H-11V70Q-11 52-23 37Q-35 51-35 70Z M-1 116H22V70Q22 52 10 37Q-1 51-1 70Z'
  const side = 'M29 14L48 19L52 125L32 124Z'
  path(midnight, 'M-38 112V63Q-38 45-23 35Q-35 57-28 77V114ZM-3 112V63Q-3 45 10 35Q-1 57 5 77V114Z')
  path(blue, 'M-29 64V116H-34V55ZM4 64V116H-1V55Z')
  path(midnight, side)
  path(blue, 'M34 23L43 26L47 119H38Z')
  path('@engrave', side)
  path(corn, arch, midnight, 2)
  path('@brick', arch)
  path(
    ice,
    'M25 115L26 39Q22 34 14 28H29L33 115ZM-9 115V62Q-9 48-18 34Q-7 43-6 57V115ZM-44 111L-41 56L-41 111Z',
  )
  path(
    midnight,
    'M-37 115V65Q-37 46-23 33Q-8 46-8 65V113H-12V65Q-12 51-23 38Q-34 51-34 65V115ZM-3 115V65Q-3 46 10 33Q25 46 25 65V113H21V65Q21 51 10 38Q0 51 0 65V115Z',
  )
  ink(midnight, 1.1, 'M-40 114V65Q-40 45-23 30Q-6 45-6 65V114V65Q-6 45 10 30Q28 45 28 65V114')
  path(midnight, 'M-47 15V9H-44V5H-32V9H-12V3H0V9H20V5H32V9H46V13H51V21L33 26H-46V20H-48Z')
  path(corn, 'M-45 13H32V22H-45ZM-42 7H-36V12H-42ZM-10 5H-4V11H-10ZM22 7H28V12H22Z')
  ink(ice, 1.6, 'M-47 12H33M-45 22H32M-42 28H30')
  path(
    midnight,
    repeat(14, (i) => box(i * 5.4 - 44, 15, 3, 5)),
  )
  path(gold, 'M-44 15H-41V20H-44ZM-12 15H-9V20H-12ZM25 15H28V20H25Z')
  ink(blue, 1.5, 'M33 13L48 17M36 23L48 20')
  // Granite caisson and battered footings
  path(midnight, 'M-48 115H52L56 169H60V179H65L69 213H-65L-61 179H-56V169H-51Z')
  path(blue, 'M-46 132H35L38 170H-50ZM-53 173H41V179H-53ZM-58 181H44L46 211H-61Z')
  path('@brick', 'M-46 132H35L38 170H-50ZM-58 181H44L46 211H-61Z')
  path('@engrave', 'M-46 132H35L38 170H-50ZM-58 181H44L46 211H-61Z')
  path(
    corn,
    'M29 138L34 136L37 169H30ZM37 182H43L45 209H39ZM-54 173H41V175H-54ZM-58 181H44V183H-58Z',
  )
  ink(midnight, 2, 'M-49 156H36M-60 193H44M-61 203H45')
  path(midnight, 'M-48 133L37 132L35 144H-48Z')
  // Ironwork and a tiny swallowtail.
  ink(midnight, 1.8, 'M-6 4V-27')
  circle(midnight, -6, -27, 1.5)
  path(gold, 'M-5-26Q3-30 11-25L24-25L18-20L24-14Q15-12 8-15Q1-17-5-15Z')
  ink(midnight, 1, 'M-5-23Q2-25 9-22L18-21M-5-19Q2-21 8-18L16-17')
  end()
}
function bridge() {
  // Each stretch of wire is a parabolic arc between the anchor and saddles.
  const deck = (x) => 126 + x * 0.154
  const depth = (x) => 16 - 0.015 * x
  const cable = (a, b, y0, control, y1, w, offset, spac, opt = false) => {
    const interpolated = (t) => (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * control + t * t * y1
    const count = Math.ceil((b - a) / spac)
    const anchor = (t) => n(a + (b - a) * t + offset * (1 - 0.00115 * (a + (b - a) * t)))
    const wires = repeat(count, (i) => {
      const t = i / count,
        x = anchor(t),
        y = n(interpolated(t))
      return y < deck(x) ? `M${x} ${y}V${n(deck(x))}` : ''
    })
    ink(opt ? blue : midnight, w * 0.31, wires)
    const d = `M${anchor(0)} ${y0}Q${anchor(0.5)} ${control} ${anchor(1)} ${y1}`
    ink(opt ? blue : midnight, w, d)
    if (!opt) ink(ice, w * 0.2, d)
  }
  function suspend(offset, far) {
    cable(-90, 190, 131, 147, 51, far ? 2.1 : 3.9, offset, 11, far)
    cable(190, 526, 51, 231, 150, far ? 1.8 : 3.2, offset, 8, far)
    cable(526, 720, 150, 239, 229, far ? 1 : 2, offset, 7, far)
  }
  suspend(-30, true)
  for (const [x, y, span, weight] of [
    [161, 57, -159, 1],
    [215, 57, 105, 1],
    [514, 151, -73, 0.65],
    [537, 151, 71, 0.65],
  ]) {
    const length = Math.ceil(Math.abs(span) / 12)
    ink(
      midnight,
      weight,
      repeat(length, (i) => {
        const dx = n(x + ((i + 1) * span) / length)
        return `M${x} ${y}L${dx} ${n(deck(dx))}`
      }),
    )
  }
  bridgeTower(526, 144, 0.54)
  bridgeTower(190, 40, 1)
  suspend(0, false)
  // Slender, tapered open truss viewed from below.
  const deckPath = (dy = 0) => `M-8 ${n(deck(-8) + dy)}L737 ${n(deck(737) + dy)}`
  path(midnight, `${deckPath(-1)}L737 245L-8 ${n(deck(-8) + depth(-8))}Z`)
  let cut = '',
    truss = '',
    railing = ''
  for (let x = -12; x < 732;) {
    const d = depth(x),
      y = deck(x),
      step = d * 0.83
    const m = n(x + step / 2),
      to = n(x + step)
    cut += `M${n(x)} ${n(y + 2)}L${to} ${n(deck(to) + 2)}L${m} ${n(deck(m) + d * 0.75)}Z`
    truss += `M${n(x)} ${n(y + d * 0.76)}L${m} ${n(deck(m) + 1)}L${to} ${n(deck(to) + d * 0.76)}Z`
    railing += `M${n(x)} ${n(y)}v-${n(d * 0.43)}`
    x += step
  }
  path(corn, cut)
  ink(blue, 1, truss)
  ink(midnight, 0.85, railing + deckPath(-3.6))
  ink(midnight, 1.5, 'M-8 118L728 236')
  ink(gold, 1.3, deckPath(1))
  ink(ice, 0.75, 'M-3 139L737 244')
  path(
    midnight,
    'M-4 142L33 147L43 255H-4ZM632 231L645 233L647 254H630ZM685 239L693 240L695 254H684Z',
  )
  rect('@engrave', 0, 147, 34, 101)
  // Dock lamps
  for (let x = 40; x < 655; x += 79) {
    const y = n(deck(x)),
      s = n(1 - x * 0.001)
    group(x, y, s)
    path(midnight, 'M-1 0V-14H-3V-19H0V-21H1V-19H4V-14H2V0Z')
    rect(gold, -2, -18, 5, 3)
    end()
  }
}

function quay() {
  // Sheds along the piers
  for (const [x, y, w, t, s = 0, tank = false] of [
    [-4, 173, 76, 3, 2],
    [60, 193, 47, 0, 0, true],
    [102, 217, 33, 1],
    [231, 232, 47, 0],
    [263, 221, 65, 3, 2],
    [315, 232, 43, 0],
    [371, 241, 40, 0],
    [1012, 231, 72, 0, 2],
    [1070, 224, 46, 3],
    [1110, 202, 56, 1],
    [1152, 216, 73, 3, 2],
    [1221, 200, 67, 0, 1, true],
    [1282, 220, 67, 1],
    [1331, 184, 51, 0, 0, true],
    [1366, 213, 69, 3],
    [1432, 207, 39, 2, 1],
    [1465, 201, 57, 3],
    [1518, 209, 34, 0],
    [1551, 194, 52, 0, 1, true],
  ]) {
    if (tank) use('tank', x + 8, y - 7)
    if (w > 49) use('roof', x, y, 0.7)
    block(x, y, w, 252, t, s)
  }
  // Low terminal and clock cupola
  group(1187, 238)
  path(midnight, 'M-68 14V0L-57-12H-11V-20H-8V-32L0-45L8-32V-20H11V-12H58L68 0V14Z')
  path(corn, 'M-65-1L-57-10H-12V-1ZM11-10H50L56-1H11ZM-6-31L0-43L-1-31Z')
  path('@engrave', 'M-65-1L-57-10H-12V-1ZM11-10H50L56-1H11ZM-6-31L0-43L-1-31Z')
  path(ice, 'M-66 0H56V2H-66ZM-10-19H9V-17H-10Z')
  circle(gold, 0, -25, 4.5)
  ink(midnight, 1, 'M-2-27L0-25V-29')
  path(
    corn,
    repeat(13, (i) => `M${-62 + i * 9} 10v-4a3 3 0 0 1 6 0v4Z`),
  )
  path(gold, [-53, -44, -17, -8, 19, 37].map((x) => `M${x} 10v-4a3 3 0 0 1 6 0v4Z`).join(''))
  path(ice, 'M-7-31H6V-30H-7ZM-8-11L0-15L8-11H4L0-13L-4-11Z')
  end()
  path(
    midnight,
    'M0 249H498V251H833V249H1005V245H1190V248H1242V240H1383V244H1418V242H1477V247H1600V258H0Z',
  )
  path(blue, 'M0 252H500V253H0ZM835 253H1600V255H835Z')
  path(
    gold,
    repeat(70, () => box(random(0, 1596), random(250, 255), random(1, 5), 1.4)),
  )
  path(
    ice,
    repeat(86, () => box(random(0, 1596), random(251, 255), random(2, 11), 1)),
  )
}
function river() {
  rect(ice, 0, 258, 1600, 42)
  path(
    blue,
    'M0 258H517L311 262L448 263L215 267L355 268L0 277ZM916 258H1600V280L1294 278L1376 275L1022 272L1173 269L981 267L1215 264L868 262Z',
  )
  path(midnight, 'M0 258H402L124 261L259 263L0 267ZM1002 258H1600V265L1332 263L1382 261Z')
  rect('@water', 0, 258, 1600, 42)
  for (const [color, total] of [
    [corn, 92],
    [paper, 104],
    [blue, 88],
    [midnight, 45],
    [gold, 48],
    [paper, 43],
  ]) {
    let d = ''
    for (let i = 0; i < total; i++) {
      const y = random(259, 299),
        x = color === gold ? random(969, 1041) : random(-20, 1599)
      if (color === midnight && x >= 385 && x < 920) continue
      const w = random(5, color === gold ? 37 : 63),
        h = n(random(5, 18) / 10)
      d += `M${x} ${y}l${n(w * 0.76)}-${h}L${x + w} ${y}l-${n(w * 0.78)} ${n(h * 0.38)}Z`
    }
    path(color, d)
  }
}
function save(file) {
  writeFileSync(new URL(`../public/assets/${file}.svg`, import.meta.url), drawing + '</svg>\n')
}
start(1600, 300, 'New York Harbor at sundown')
definePlates()
atmosphere()
horizon(0)
financialDistrict()
bridge()
quay()
river()
save('city')
start(160, 56, 'East River ferry at dusk')
// Two decks with enclosed saloons, pilothouse, a raked funnel and radio mast.
path(paper, 'M1 47L58 44L157 46L124 51L92 50L68 54L81 50L24 52L39 49Z')
path(blue, 'M9 51L52 49V51ZM55 53L103 51V53ZM119 52L151 50L144 52Z')
ink(midnight, 1.2, 'M48 32V11M48 12L61 24M48 11L31 30M100 16V2M94 7H106M100 7L81 22M100 7L121 23')
path(gold, 'M47 12L33 12L37 15L33 18L47 17ZM99 3H87L90 5L87 7H99Z')
path(midnight, 'M30 40V30H41V23H63L60 9H71L76 22H90V15H110L112 22H126V31H137V39Z')
path(gold, 'M64 13H71L74 22H67ZM91 17H109L110 22H91ZM43 25H124V31H43ZM32 32H135V39H32Z')
path(paper, 'M43 26H123V30H43ZM33 33H134V38H33ZM64 12H71V14H64Z')
path(
  midnight,
  'M39 22H128V24H39ZM28 30H139V32H28ZM88 14H112V16H88Z' +
    repeat(12, (i) => box(45 + 6.7 * i, 26, 4.5, 4)) +
    repeat(16, (i) => box(36 + 6 * i, 33, 4, 4)) +
    repeat(3, (i) => box(93 + 5.5 * i, 17, 3, 4)),
)
ink(midnight, 1, 'M29 35H24V39M138 35H146V39M28 33V39M141 33V39')
path(midnight, 'M20 37L53 39H119L152 35L141 46L134 49H37L25 45Z')
path(gold, 'M24 39L56 40H118L148 37L144 42L134 45H36L28 43Z')
path(paper, 'M38 47H132L122 48H42Z')
for (const x of [38, 56, 116, 136]) {
  circle(midnight, x, 41.5, 2.7)
  circle(corn, x, 41.5, 1.2)
}
save('ferry')
