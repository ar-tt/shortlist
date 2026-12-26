// Move a paper profile into the next view. The anchor works even before the 3D scene starts.
export function handoff(link, focus, start) {
  let leaving = false
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  link.addEventListener('click', event => {
    if (reduce.matches || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !window.gsap) return
    event.preventDefault()
    if (leaving) return
    leaving = true
    start?.()
    const stage = document.createElement('div')
    const illustration = document.createElement('img')
    illustration.src = '/assets/skyline-880.webp'
    illustration.alt = ''
    const {left,top,width,height} = focus.getBoundingClientRect()
    stage.className='handoff'
    stage.setAttribute('aria-hidden','true')
    stage.append(illustration)
    document.body.append(stage)
    gsap.set(stage,{left,top,width,height,rotation:-4,opacity:0,scale:.58})
    const reveal = Math.max(innerWidth/width,innerHeight/height)*1.12
    const depart=()=>{
      try{ sessionStorage.setItem('shortlist:arrival',Date.now()) }catch{}
      location.assign(link.href)
    }
    gsap.timeline({onComplete:depart,defaults:{ease:'power3.inOut'}})
      .to(stage,{opacity:1,scale:.85,duration:.19})
      .to(stage,{x:innerWidth*.5-left-width*.5,y:innerHeight*.5-top-height*.5,rotation:0,scale:reveal,duration:.36},.13)
    addEventListener('pageshow',()=>{stage.remove();leaving=false},{once:true})
  })
}
