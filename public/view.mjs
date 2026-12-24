import { icon } from './icons.mjs'
import { STAGES, edition, COST } from './rules.mjs'

const formatDay = (day) =>
  new Date(day + 'T12:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
const escapeText = (str) =>
  str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
function destination(answer) {
  const url =
    answer.linkedin ||
    'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(answer.name)
  return `<a class="ts-button destination" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${answer.linkedin ? 'View on LinkedIn' : 'Search LinkedIn'} ${icon('ext', 16)}</a>`
}

function photoNotice(credit) {
  if (!credit) return ''
  const [attribution, license] = credit.label.split(' · ')
  const terms = {
    'CC BY 2.0': 'by/2.0',
    'CC BY 4.0': 'by/4.0',
    'CC BY-SA 4.0': 'by-sa/4.0',
    'Public domain': null,
  }
  const link = terms[license]
    ? `<a href="https://creativecommons.org/licenses/${terms[license]}/" target="_blank" rel="noopener noreferrer">${license}</a>`
    : license
  return `<p class="fine">Portrait cropped from <a href="${credit.url}" target="_blank" rel="noopener noreferrer">${escapeText(attribution)}</a> · ${link}</p>`
}
function schoolCredit({ logo }) {
  const crest = {
    'university-of-oxford.png': ['Oxford', 'ChevronTango', 'Coat_of_arms_of_the_University_of_Oxford.svg'],
    'university-of-cambridge.png': [
      'Cambridge',
      'Massive hair',
      'Coat_of_Arms_of_the_University_of_Cambridge.svg',
    ],
  }[logo]
  if (!crest) return ''
  const [name, artist, file] = crest
  return `<p class="fine"><a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank" rel="noopener noreferrer">${name} arms</a> by ${artist}, resized and padded under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>.</p>`
}
function fact(round) {
  const { answer, points, won, corrected, profile } = round
  return `<div class="fact">
  <div class="fact-person"><img width="76" height="76" alt="" src="/assets/portraits/${profile.photo}"><div><h3>${answer.name}</h3><p>${profile.headline}</p></div></div>
  <div class="fact-score">${won ? 'Solved on clue ' + round.moves.length : 'Round complete'} · ${points} / 100 points</div>
  ${corrected ? '<p class="fixed-name">Spelling corrected automatically.</p>' : ''}
  <section class="fact-note"><h3>Fun fact</h3><p>${answer.note}</p></section>
  ${!answer.linkedin ? '<p class="no-match">We couldn’t verify a personal LinkedIn profile. You can search for this name instead.</p>' : ''}
  <div class="fact-actions">${destination(answer)}<button data-close class="outline">See result</button></div>
 </div>`
}

const solidIcons = {
  home: 'M12 2 1 10h3v11h6v-7h4v7h6V10h3z',
  archive:
    'M9 3h6c1.1 0 2 .9 2 2v2h4a2 2 0 0 1 2 2v4H1V9a2 2 0 0 1 2-2h4V5c0-1.1.9-2 2-2zm0 4h6V5H9zM1 14h9v2h4v-2h9v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z',
  stats: 'M2 12h5v9H2zm8-10h5v19h-5zm8 5h5v14h-5z',
  help: 'M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-1 15h2v2h-2zm-3-6a4 4 0 1 1 6.5 3.1c-.8.6-1.5.8-1.5 1.9h-2c0-1.8 1-2.5 2.2-3.4A2 2 0 1 0 10 10z',
}
function navIcon(key) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path fill-rule="evenodd" d="${solidIcons[key]}"/></svg>`
}
export function header(daily = true) {
  const nav = [
    ['archive', 'Archive'],
    ['stats', 'My stats'],
    ['help', 'How to play'],
  ]
  return `<header><div class="mast">
   <a href="/" class="brand" aria-label="Shortlist home"><img src="/assets/mark.svg" alt="" width="34" height="34"><span>Shortlist</span></a>
   <nav aria-label="Game">
    <a href="/play" ${daily ? 'aria-current="page"' : ''}>${navIcon('home')}<span>Today</span></a>
    ${nav.map(([id, label]) => `<button data-modal="${id}" aria-label="${label}" ${!daily && id === 'archive' ? 'aria-current="page"' : ''} aria-haspopup="dialog">${navIcon(id)}<span>${label}</span></button>`).join('')}
   </nav></div></header>`
}

function logo(file) {
  return `<img class="logo" width="48" height="48" src="/assets/${file ? 'marks/' + file : 'building.svg'}" alt="">`
}
function schoolsFor({ clues, profile }) {
  return [{ ...clues[0], logo: profile.logos[0] }, ...profile.earlierEducation]
}
const schoolAnchor = (index) => (index === 0 ? 'step-0' : 'school-' + index)

function profileHeader(round) {
  const { profile: p, clues, answer, done } = round
  const final = clues.length === STAGES
  const recent = clues.length - 1
  const location = p.location || p.industry
  const affiliation = (id, file, org) => `<a href="#${id}">${logo(file)}<span>${org}</span></a>`
  const affiliations = recent
    ? affiliation('step-' + recent, p.logos[recent], clues[recent].org) +
      affiliation(schoolAnchor(0), p.logos[0], clues[0].org)
    : schoolsFor(round)
        .map((school, i) => affiliation(schoolAnchor(i), school.logo, school.org))
        .join('')
  const snapshot = p.followers
    ? `<div class="audience"><button class="link" data-modal="info" title="Approximate LinkedIn count from ${p.asOf}">${p.followers} followers</button>${p.connections ? ' · ' + p.connections + ' connections' : ''}</div>`
    : ''
  const mask = p.cover?.mask && !done ? `<span class="redaction ${p.cover.mask}"></span>` : ''
  const hero =
    final && !p.cover
      ? ''
      : p.cover
        ? `<img class="cover" src="/assets/covers/${p.cover.file}" width="792" height="198" alt="">${mask}`
        : '<img class="cover" src="/assets/skyline-1540.webp" srcset="/assets/skyline-880.webp 880w, /assets/skyline-1540.webp 1540w" sizes="(max-width: 850px) 100vw, 792px" alt="" width="792" height="198" fetchpriority="high">'
  const avatar = p.photo ? 'portraits/' + p.photo : 'mystery.svg'
  return `<section aria-labelledby="who" data-layout="${p.cover?.layout || 'standard'}" class="sheet profile ${final ? 'final' : ''}">
  <div class="banner ${hero ? '' : 'default'}">${hero}</div>
  <div class="avatar"><img src="/assets/${avatar}" width="152" height="152" alt="${p.photo ? 'Executive portrait' : ''}"></div>
  <div class="profile-tools">
    <button class="profile-info" data-modal="info" aria-label="About this profile">${icon('help', 21)}</button>
  </div>
  <div class="identity">
    <div class="intro">
      <h1 tabindex="-1" id="who">${done ? answer.name : final ? '<span class="sr">Name hidden</span><span class="hidden-name" aria-hidden="true"></span>' : 'Mystery Executive'}</h1>
      <p class="headline">${p.headline || (p.location ? p.industry : 'Who’s behind this profile?')}</p>
      <p class="geo">${location}<span class="divider"> · </span><button class="link" data-modal="info">Profile info</button></p>
      ${snapshot}
    </div>
    <div class="affiliations">${affiliations}</div>
  </div>
  <div class="profile-actions">
    ${
      done
        ? `${destination(answer)}<button class="secondary" id="share">${icon('share', 17)}<span>Copy result</span></button>`
        : `<button class="ts-button" data-search><span class="plus" aria-hidden="true">+</span> <span class="guess-text">Make a guess</span></button>
    <button id="pass" class="secondary">${final ? 'Give up' : 'Skip clue <span>−' + COST + ' pts</span>'}</button>`
    }
    <button class="outline" data-modal="more" aria-label="More" aria-haspopup="dialog"><span>More</span></button>
  </div>
  ${done ? '<textarea id="copy" aria-label="Copy this result" rows="3" readonly hidden></textarea>' : ''}
 </section>`
}

function education(round) {
  const schools = schoolsFor(round)
  const first = round.clues.length === 1 ? 'milestone newest' : 'milestone'
  return `<section class="sheet resume education"><h2>Education</h2>
    <ul>${schools
      .map(
        (school, i) => `<li class="position">${logo(school.logo)}
      <div id="${schoolAnchor(i)}" tabindex="-1" class="jobs ${i === 0 ? first : ''}">
        <h3>${school.org}</h3>
        <p class="org">${school.title}</p>
        <p class="period">${school.period || school.year}</p>
        ${school.detail ? `<p class="description">${school.detail}</p>` : ''}
      </div>
    </li>`,
      )
      .join('')}</ul></section>`
}

function experience({ clues, profile }) {
  if (!profile.experience.length) return ''
  function company({ org, logo: file, duration, roles }) {
    const grouped = roles.length > 1
    const heading = grouped
      ? `<h3 class="employer">${org}</h3><p class="tenure">${duration || roles.length + ' positions'}</p>`
      : ''
    function position({ title, period, detail, step }) {
      const anchor = step ? `id="step-${step}" tabindex="-1"` : ''
      const classes = [
        'job',
        grouped && 'grouped',
        step && 'milestone',
        step === clues.length - 1 && 'newest',
      ]
      return `<li ${anchor} class="${classes.filter(Boolean).join(' ')}">
        ${grouped ? `<h4>${title}</h4>` : `<h3>${title}</h3><p class="org">${org}</p>`}
        <p class="period">${period}</p>
        ${detail ? `<p class="description">${detail}</p>` : ''}
      </li>`
    }
    return `<li class="position">${logo(file)}<div class="jobs">${heading}
      <ol class="positions">${roles.map(position).join('')}</ol></div></li>`
  }
  return `<section class="sheet resume experience"><h2>Experience</h2>
    <ul>${profile.experience.map(company).join('')}</ul></section>`
}
export function pathway(round) {
  return `<div class="history">${experience(round)}${education(round)}</div>`
}
function controls(round) {
  const final = round.clues.length === STAGES
  return `<form id="guess" autocomplete="off" class="${final ? 'last' : ''}">
   ${
     final
       ? `<fieldset><legend>Final shortlist</legend>
    <div class="finalists">${round.choices.map((name) => `<label><input type="radio" name="finalist" value="${escapeText(name)}" required><span>${escapeText(name)}</span></label>`).join('')}</div>
   </fieldset>`
       : '<label for="name">Your guess</label>'
   }
   <div class="actions">
    ${
      final
        ? ''
        : `<div class="field">
     <input id="name" placeholder="Enter any name" aria-describedby="guess-hint error" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="80" enterkeyhint="go">
    </div>`
    }
    <button type="submit" class="ts-button">${final ? 'Confirm guess' : 'Guess'}</button>
   </div>
   <p id="error" class="warning" role="alert" hidden></p>
   ${final ? '' : '<p id="guess-hint">Up to two typos are OK. Three choices appear on the last clue.</p>'}
 </form>`
}
function guide(round) {
  if (round.clues.length === STAGES) return ''
  const next = [
    '',
    'Early career',
    'Career and network details',
    'Career progression',
    'Portrait and final shortlist',
  ][round.clues.length]
  return `<section class="sheet guide"><div>${icon('lock', 17)}Next clue</div><h2>${next}</h2><p>Worth ${round.points - COST} points</p></section>`
}
function movesList(round) {
  if (!round.moves.length) return ''
  return `<ol class="attempts" aria-label="Your guesses">${round.moves
    .map((name, i) => {
      const win = round.won && i === round.moves.length - 1
      const corrected = round.corrected && i === round.moves.length - 1
      return `<li class="${name ? (win ? 'win' : 'miss') : 'skip-row'}">${icon(name ? (win ? 'check' : 'close') : 'next', 16)}<span class="sr">Clue ${i + 1}.</span>
  <span class="move-name">${corrected ? '<small>Spelling corrected to </small>' : ''}<bdi>${name ? escapeText(name) : 'Skipped'}</bdi></span><span class="change">${win ? 'Solved' : '−20'}</span></li>`
    })
    .join('')}</ol>`
}

function result(round, today) {
  const { won, moves } = round
  return `<div class="result">
    <h2 class="verdict">${won ? `Solved in ${moves.length} clue${moves.length === 1 ? '' : 's'}!` : 'Better luck next time'}</h2>
    <p>${round.answer.name} · ${round.answer.role}</p><button type="button" class="link reopen-fact" data-modal="fact">Read the fun fact ${icon('right', 16)}</button>
    <div class="result-actions">
    ${today === round.day ? '<button class="ts-button" data-modal="archive">Play another puzzle</button>' : '<a class="ts-button" href="/play">Play today’s puzzle</a>'}
    <a class="link" href="/?day=${round.day}&amp;practice=1">Replay for practice</a></div>
   </div>`
}
export function board(round, today, streak, practice = false) {
  const { day, points, done, clues, answer } = round
  const daily = today === day
  const n = clues.length
  return `<div class="layout">
  <article class="feed">
    ${profileHeader(round)}
    ${round.profile.about ? `<section class="sheet resume about"><h2>About</h2><p>${round.profile.about}</p></section>` : ''}
    ${pathway(round)}
    ${n > 1 ? `<a class="sheet return-puzzle" href="#${done ? 'who' : n === STAGES ? 'guess' : 'name'}">${done ? 'Back to profile' : n === STAGES ? 'Back to the three choices' : 'Back to your guess'}</a>` : ''}
  </article>
  <aside aria-label="Puzzle">
    <section class="sheet game">
      <div class="datebar"><h2>${practice ? 'Practice' : daily ? 'Daily' : 'Archive'} #${edition(day)}</h2><strong class="points">${points} pts</strong></div>
      <div class="date"><time datetime="${day}">${formatDay(day)}</time>
       ${practice ? '<a href="/?day=' + day + '">Exit practice</a>' : daily ? `<span class="streak">${icon('flame', 16)} ${streak} day streak</span>` : '<a href="/play">Today’s puzzle</a>'}</div>
      <div class="path-head">${done ? 'Result' : 'Clue ' + n + ' of ' + STAGES}<div class="progress" aria-hidden="true">${Array.from({ length: STAGES }, (_, i) => `<i class="${i < (done ? round.moves.length : n) ? 'filled' : ''}"></i>`).join('')}</div></div>
      ${done ? result(round, today) : controls(round)}
      ${movesList(round)}
    </section>
    ${done ? `<section class="sheet explainer"><h2>Next up</h2><p>${practice ? 'Practice leaves your daily result unchanged.' : 'A new profile arrives at midnight in New York.'}</p><button class="link" data-modal="stats">See daily stats ${icon('right', 16)}</button></section>` : guide(round)}
  </aside>
 </div>`
}

export function dialogBody(kind, dates, records, stats, day, round) {
  const titles = {
    fact: round.done ? (round.won ? 'You got it!' : 'The answer') : '',
    more: 'More options',
    info: 'About this profile',
    archive: 'Puzzle archive',
    stats: 'Daily stats',
    help: 'How to play',
    surrender: 'Reveal the answer?',
  }
  let body
  if (kind === 'fact' && round.done) body = fact(round)
  else if (kind === 'info') {
    const { profile: p } = round
    body =
      '<p>These roles come from public biographies, filings and interviews. Dates marked “Estimated” are inferred from nearby career milestones. Durations based on years alone are approximate. Overlapping positions count once toward company tenure.</p>' +
      (p.followers
        ? '<p>The LinkedIn snapshot from around ' +
          p.asOf +
          ' showed ' +
          p.followers +
          ' followers' +
          (p.connections ? ' and ' + p.connections + ' connections' : '') +
          '. These figures can change.</p>'
        : '') +
      (p.photo
        ? '<p>The portrait comes from a public source. ' +
          (p.cover
            ? 'The banner comes from a LinkedIn profile capture.'
            : 'No banner was verified for this person. Shortlist uses a neutral cover here.') +
          '</p>'
        : '<p>The last clue reveals a real portrait. Where available, it also reveals a LinkedIn banner.</p>') +
      '<p>Shortlist is an independent game. The career highlights are edited for the puzzle. LinkedIn controls which sections and photos you can see on its site.</p>' +
      photoNotice(round.answer?.photoCredit) +
      schoolsFor(round).map(schoolCredit).join('')
  } else if (kind === 'more') {
    body =
      '<div class="menu"><button data-modal="help">How to play</button><button data-modal="archive">Puzzle archive</button><button data-modal="stats">Daily stats</button><button data-modal="info">About this profile</button>' +
      (round.done ? '<a href="/?day=' + day + '&amp;practice=1">Replay for practice</a>' : '') +
      '</div>'
  } else if (kind === 'archive') {
    body = `<p>Play any of the last 14 puzzles. Only today’s puzzle counts toward your streak.</p>
      <ul class="dates">${dates
        .map((date, i) => {
          const r = records[date]
          const status = r?.done
            ? r.won
              ? `${r.points} pts`
              : 'Missed'
            : r?.moves.length
              ? 'Resume'
              : 'Play'
          return `<li><a href="${i ? '/?day=' + date : '/play'}" ${day === date ? 'aria-current="page"' : ''}>
          <b>#${edition(date)}</b><span>${i ? formatDay(date) : 'Today'}</span>
          <span>${day === date ? 'Open' : status} ${icon(day === date ? 'check' : 'right', 16)}</span>
        </a></li>`
        })
        .join('')}</ul>`
  } else if (kind === 'stats') {
    body = `<dl class="numbers">${[
      ['Played', stats.played],
      ['Solved', stats.won],
      ['Streak', stats.streak],
      ['Points', stats.score],
    ]
      .map(([label, n]) => `<div><dt>${label}</dt><dd>${n}</dd></div>`)
      .join('')}</dl>
      <h3>Clues needed to solve</h3>
      <ol class="bars">${stats.distribution.map((count, i) => `<li><span>${i + 1}</span><div><div style="width:${(count * 100) / Math.max(1, ...stats.distribution)}%"></div></div><b>${count}</b></li>`).join('')}</ol>
      <p>${stats.played ? 'Stats track daily results saved on this browser.' : 'Finish today’s puzzle to see your first result here.'} Archive practice is separate.</p>`
  } else if (kind === 'surrender') {
    body =
      '<p>This ends the puzzle with zero points. You still have one guess left.</p><div class="result-actions"><button class="ts-button" data-close>Keep playing</button><button id="reveal">Reveal answer</button></div>'
  } else {
    body = `<p>Name the finance leader in five clues or fewer. Only the last clue gives you a choice of names.</p>
      <ol class="rules">
        <li>${icon('cap', 25)}<span><b>Start with education.</b> The next four clues reveal jobs and promotions. Each employer’s newest position appears first.</span></li>
        <li>${icon('search', 24)}<span><b>Make a guess.</b> Type any name and press Guess. We check for up to two typos after you submit. Each miss or skip reveals more of the career. The final clue adds a portrait and three choices.</span></li>
        <li>${icon('coin', 25)}<span><b>Keep your points.</b> Start at 100. Each miss or skip costs 20. Solve before you run out.</span></li>
      </ol><p>New puzzle at midnight in New York. Solve on consecutive days to build a streak.</p>
      <button data-close class="ts-button">Got it</button>
      <p class="fine">Based on public biographies and interviews. Dates mark career milestones. Shortlist is independent of LinkedIn.</p>`
  }
  return `<div class="dialog-head"><h2 id="dialog-title">${titles[kind]}</h2><button data-close aria-label="Close">${icon('close', 22)}</button></div><div class="dialog-body">${body}</div>${kind === 'archive' ? '<button class="oldest" hidden>Older puzzles ↓</button>' : ''}`
}
