const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const label = (date) => {
  if (date === 'present') return 'Present'
  const [year, month] = date.split('-')
  return month ? months[Number(month) - 1] + ' ' + year : year
}

const monthIndex = (stamp) => Number(stamp.slice(0, 4)) * 12 + Number(stamp.slice(5, 7)) - 1
const count = (n, unit) => n + ' ' + unit + (n === 1 ? '' : 's')

// A month shown as both the end of one position and start of the next counts
// in each position. Employer tenure spans that month just once.
export function duration(start, end, today) {
  if (!start || !end) return ''
  const last = end === 'present' ? today.slice(0, 7) : end
  if (start.length === 4 || last.length === 4) {
    const years = Number(last.slice(0, 4)) - Number(start.slice(0, 4))
    return years > 0 ? 'about ' + count(years, 'yr') : ''
  }
  const total = monthIndex(last) - monthIndex(start) + 1
  if (total <= 0) return ''
  const years = Math.floor(total / 12)
  const remainder = total % 12
  return [years && count(years, 'yr'), remainder && count(remainder, 'mo')].filter(Boolean).join(' ')
}

function dates(role, today) {
  if (role.period) return role.period
  const { start, end } = role
  const range = start === end ? label(start) : label(start) + ' – ' + label(end)
  const span = duration(start, end, today)
  return span ? range + ' · ' + span : range
}

// A return after a documented gap gets a fresh company entry.
function gap(end, start) {
  if (!end || !start || end === 'present') return false
  if (end.length === 4 || start.length === 4) return Number(start.slice(0, 4)) - Number(end.slice(0, 4)) > 1
  return monthIndex(start) - monthIndex(end) > 1
}

export function revealWork(batches, shown, today, done, primary) {
  const companies = []
  const jobs = []
  for (const [i, batch] of batches.slice(0, shown).entries()) {
    const main = primary && i === batches.length - 1 ? batch.findLastIndex(role => role.org === primary) : -1
    const anchor = main < 0 ? batch.length - 1 : main
    for (const [j, role] of batch.entries()) {
      const org = (done && role.revealedOrg) || role.org
      const period = dates(role, today)
      const position = { title: role.title, period: role.estimated ? 'Estimated · ' + period : period }
      if (role.detail) position.detail = role.detail
      if (role.evidence && j !== anchor) position.noteStep = i + 1
      if (j === anchor) {
        position.step = i + 1
        jobs.push({ org, ...position })
      }
      let company = companies.at(-1)
      if (!company || company.org !== org || gap(company.companyEnd || company.end, role.start)) {
        company = {
          org,
          roles: [],
          start: role.companyStart || role.start,
        }
        companies.push(company)
      }
      // ISO dates sort in order, and the sentinel "present" sorts last.
      if (role.end && (!company.end || company.end < role.end)) company.end = role.end
      if (role.companyEnd) company.companyEnd = role.companyEnd
      company.roles.unshift(position)
    }
  }
  const groups = companies.reverse().map(({ org, roles, start, end, companyEnd }, i) => {
    // A company can span two clues. Never include unrevealed tenure in its total.
    const continues = i === 0 && batches[shown]?.[0]?.org === org
    const span = duration(start, (!continues && companyEnd) || end, today)
    return { org, roles, ...(roles.length > 1 && span ? { duration: span } : {}) }
  })
  return { jobs, groups }
}
