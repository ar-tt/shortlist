import {handoff} from './motion.mjs'
import { gameDay, nextReset } from './rules.mjs'

const date = document.querySelector('time').dateTime
const openedDay = gameDay()
function sync() {
  if (openedDay !== gameDay()) return location.reload()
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
}
sync()
addEventListener('storage', sync)
addEventListener('pageshow', sync)
setTimeout(sync, Math.max(1000, nextReset() - Date.now() + 100))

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
handoff(document.querySelector('.play'),deck,()=>toggleRules(false))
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
