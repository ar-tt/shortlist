export const STAGES = 5
export const COST = 20
export const value = (stage) => (STAGES - stage) * COST

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/New_York' })
export const gameDay = (time = new Date()) => calendar.format(time)
export const dayNumber = (date) => Math.floor(Date.parse(date + 'T00:00Z') / 86400000)
export const offset = (date, days) => new Date((dayNumber(date) + days) * 86400000).toISOString().slice(0, 10)
export const edition = (day) => dayNumber(day) - dayNumber('2026-12-10') + 1
// Older newly playable slots are bonus puzzles. Avoid overwriting a
// previously expired daily result that happened to have the same date.
export const isBonus = (day, mode) => day < (mode === 'famous' ? '2026-12-21' : '2026-12-14')
export const recordKey = (day, mode) => isBonus(day, mode) ? 'bonus:' + day : day
export const issue = (day, mode) =>
  isBonus(day, mode) ? 'B' + (dayNumber(day) - dayNumber('2026-11-27')) : edition(day)
export const gameLink = (mode, day, practice = false) => {
  const base = mode === 'famous' ? '/famous' : day ? '/' : '/play'
  return base + (day ? '?day=' + day + (practice ? '&practice=1' : '') : '')
}

export function nextReset(time = Date.now()) {
  const day = gameDay(time)
  const next = Date.parse(offset(day, 1) + 'T04:00Z')
  return gameDay(next) === day ? next + 3600000 : next
}

export function stats(records, today) {
  const finished = Object.entries(records).filter(([date, r]) => date <= today && r.done && r.daily)
  const wins = new Set(finished.filter(([, r]) => r.won).map(([date]) => date))
  let streak = 0
  let d = !wins.has(today) && !finished.some(([day]) => day === today) ? offset(today, -1) : today
  while (wins.has(d)) {
    streak++
    d = offset(d, -1)
  }
  return {
    streak,
    played: finished.length,
    won: wins.size,
    score: finished.reduce((sum, [, r]) => sum + r.points, 0),
    distribution: Array.from(
      { length: STAGES },
      (_, i) => finished.filter(([, r]) => r.won && r.moves.length === i + 1).length,
    ),
  }
}

export function shareText(round, origin) {
  const marks = round.moves.map((id, i) =>
    !id ? '⏭️' : round.won && i === round.moves.length - 1 ? '🟩' : '🟥',
  )
  while (marks.length < STAGES) marks.push('⬜')
  const name = round.mode === 'famous' ? 'Shortlist Famous' : 'Shortlist'
  return `${name} #${issue(round.day, round.mode)} · ${round.points}/100${round.guided ? ' · Name hints' : ''}\n${marks.join('')}\n${origin}${gameLink(round.mode, round.day)}`
}

// The pass is a view over the two existing saves. No timer, new identity
// or streak reset. Archive records and practice runs never earn a stamp.
export function weekOfPlay(finance, famous, today) {
  const stamps = Array.from({ length: 7 }, (_, i) => {
    const day = offset(today, i - 6)
    const finished = r => r?.daily && r.done ? r : null
    const a = finished(finance[day])
    const b = finished(famous[day])
    return {
      day, count: Number(!!a) + Number(!!b),
      points: (a?.points ?? 0) + (b?.points ?? 0),
      early: [a, b].filter(r => r?.won && r.moves.length < STAGES).length,
    }
  })
  return {
    stamps,
    days: stamps.filter(s => s.count).length,
    doubles: stamps.filter(s => s.count === 2).length,
    early: stamps.reduce((n, s) => n + s.early, 0),
  }
}
