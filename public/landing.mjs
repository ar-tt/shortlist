import { gameDay, nextReset, edition } from './rules.mjs'

const stamp = document.querySelector('time')
let timer
function sync() {
  const date = gameDay()
  if (stamp.dateTime !== date) {
    stamp.dateTime = date
    stamp.textContent = new Date(date+'T12:00Z').toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric', timeZone:'UTC' })
    document.querySelector('.issue span').textContent = edition(date)
  }
  clearTimeout(timer)
  timer=setTimeout(sync,Math.max(1000, nextReset() - Date.now() + 100))
  let record
  try {
    record = JSON.parse(localStorage.getItem('shortlist:v2'))?.[date]
  } catch {
    /* Browsing with storage disabled still supports a fresh round. */
  }
  document.querySelector('.play span').textContent = record?.done
    ? 'View today’s result'
    : record?.moves?.length
      ? 'Resume puzzle'
      : 'Play today’s puzzle'
  try {
    const famous = JSON.parse(localStorage.getItem('shortlist:famous:v1'))?.[date]
    document.querySelector('.easy span').textContent = famous?.done
      ? 'View Famous result' : famous?.moves?.length ? 'Resume Famous' : 'Play celebrities & presidents'
  } catch { /* A fresh game still works. */ }
}
sync()
addEventListener('storage', sync)
addEventListener('pageshow', sync)
document.addEventListener('visibilitychange',sync)

// The still and the play link work independently of the optional 3D scene.
const deck = document.querySelector('.deck')
const turn=document.querySelector('.turn')
const rules=document.querySelector('#rules')
function toggleRules(show){
  turn.setAttribute('aria-expanded',String(show))
  turn.querySelector('.turn-label span').textContent=show?'Back to profile':'Flip for rules'
  rules.hidden=!show
}
turn.addEventListener('click',()=>toggleRules(rules.hidden))
addEventListener('keydown',e=>{if(e.key==='Escape'&&!rules.hidden){toggleRules(false);turn.focus()}})
// Leave navigation entirely to the browser. Warm only the public first clue
// and its small dependencies. A fast tap never waits for any of them.
function warmGame() {
  const connection = navigator.connection
  if (connection?.saveData || /2g/.test(connection?.effectiveType) || document.hidden) return
  for (const href of ['/play', '/famous', '/organization-art.mjs', '/style.css', '/paper.css', '/app.mjs', '/view.mjs', '/icons.mjs', '/marks.mjs']) {
    const hint = document.createElement('link')
    hint.rel = 'prefetch'
    hint.fetchPriority = 'low'
    hint.href = href
    document.head.append(hint)
  }
}
if (document.readyState === 'complete') warmGame()
else addEventListener('load', warmGame, {once:true})

const motion = matchMedia('(prefers-reduced-motion: reduce)')
let destroy,
  loading = false
async function enableMotion() {
  if (motion.matches) {
    destroy?.()
    destroy = undefined
    return
  }
  if (loading || destroy) return
  loading = true
  try {
    const canvas = deck.querySelector('canvas')
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
    if (context && window.gsap) {
      const { drawDeck } = await import('./deck.min.js')
      if (!motion.matches) {
        destroy = await drawDeck(canvas, context)
        if (motion.matches) enableMotion()
      }
    }
  } catch {
    deck.classList.remove('ready')
  } finally {
    loading = false
  }
}
enableMotion()
motion.addEventListener('change', enableMotion)
addEventListener('pagehide', (e) => {
  if (!e.persisted) destroy?.()
})
