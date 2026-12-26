import * as T from 'three'

// One world unit corresponds to 200 design pixels on the printed card.
const width = 960,
  height = 640,
  scale = 200
const ink = '#0b3870'
function surface(w, h, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d'))
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
function rect(c, x, y, w, h, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
function grain(c) {
  // Bake the texture once. The seeded fibres also keep the still and live cards alike.
  let seed = 2026
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 19000; i++) {
    c.fillStyle = i % 2 ? '#ffffff18' : '#11366910'
    const x = random() * width,
      y = random() * height
    c.fillRect(x, y, 1 + random() * 3, 0.5 + random())
  }
}
function printProfile(c, skyline) {
  rect(c, 0, 0, width, height, 0, '#fffefc')
  c.drawImage(skyline, 0, -26, width, 292)
  // Printed nameplate, cancellation stamp and a machine-readable-looking spine.
  c.fillStyle = '#102d56'
  c.font = 'bold 78px Georgia,serif'
  c.fillText('Who am I?',50,484)
  rect(c,54,523,460,4,1,ink)
  c.font='bold 27px "Courier New",monospace'
  c.fillText('SHORTLIST   /   FINANCE',55,575)
  c.save()
  c.translate(752,448)
  c.rotate(-.19)
  const red='#c14022'
  c.strokeStyle=red
  for(const radius of [110,102,67]){
    c.beginPath(); c.arc(0,0,radius,0,Math.PI*2); c.lineWidth=radius===110?6:2; c.stroke()
  }
  c.fillStyle=red
  c.textAlign='center'
  c.font='bold 99px Georgia, serif'
  c.fillText('5',0,26)
  c.font='bold 25px Arial,sans-serif'
  for(const [word,sign] of [['CAREER',1],['CLUES',-1]]){
    Array.from(word).forEach((letter,i)=>{
      c.save()
      c.rotate((i-(word.length-1)*.5)*sign*.31)
      c.fillText(letter,0,sign===1?-75:93)
      c.restore()
    })
  }
  for(const x of [-84,84]){c.beginPath();c.arc(x,0,7,0,2*Math.PI);c.fill()}
  c.restore()
  grain(c)
}
function printStock(c, left) {
  const wash = c.createLinearGradient(0, 0, 270, height)
  wash.addColorStop(0, left ? '#2866d6' : '#ffdb75')
  wash.addColorStop(1, left ? '#082f79' : '#ef9627')
  rect(c, 0, 0, width, height, 0, wash)
  c.strokeStyle = left ? '#ffffff48' : '#874d2b45'
  c.lineWidth = 2
  const x = left ? 101 : width - 101
  c.save()
  c.translate(x,470)
  c.rotate(left ? -Math.PI/2 : Math.PI/2)
  c.textAlign='center'
  c.font='bold 32px "Courier New",monospace'
  c.fillStyle=left?'#fffdf7':'#142c50'
  c.fillText(left?'EXPERIENCE':'EDUCATION',0,12)
  c.restore()
  for (let i = 0; i < 48; i++) {
    c.beginPath()
    c.moveTo(0, 180 + 12 * i)
    c.bezierCurveTo(320, 620 + 2 * i, 580, 30 + 14 * i, width, 345 + 9 * i)
    c.stroke()
  }
  c.beginPath()
  c.roundRect(24, 24, width - 48, height - 48, 26)
  c.stroke()
  c.translate(x, 104)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = left ? '#eef7ff' : '#164985'
  c.lineWidth = 8
  c.stroke(
    new Path2D(
      left
        ? 'M-51 -10 L0 -38 L51 -10 Z M-32 3V30 M-11 3V30 M11 3V30 M32 3V30 M-46 42H46'
        : 'M-56 -10 L0 -37 L56 -10 L0 17Z M-32 4V25 Q0 50 32 25V4 M55 -9V23',
    ),
  )
  c.resetTransform()
  grain(c)
}
function cardShape() {
  const w = width / (scale * 2),
    h = height / (scale * 2),
    r = 0.22
  const s = new T.Shape()
  s.moveTo(-w + r, -h)
  s.lineTo(w - r, -h)
  s.absarc(w - r, -h + r, r, -Math.PI / 2, 0)
  s.lineTo(w, h - r)
  s.absarc(w - r, h - r, r, 0, Math.PI / 2)
  s.lineTo(-w + r, h)
  s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI)
  s.lineTo(-w, -h + r)
  s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5)
  return s
}
function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const object = new T.Mesh(geometry, material)
  object.position.set(x, y, z)
  parent.add(object)
  return object
}
function softShadow(parent, w, h, r, blur, x, y, z, opacity) {
  const pad = 3 * blur
  const map = surface(w + 2 * pad, h + 2 * pad, (c) => {
    c.shadowColor = '#092755'
    c.shadowBlur = blur
    c.shadowOffsetX = 2000
    rect(c, pad - 2000, pad, w, h, r, 'black')
  })
  return mesh(
    parent,
    new T.PlaneGeometry((w + pad * 2) / scale, (h + pad * 2) / scale),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity }),
    x,
    y,
    z,
  )
}
function profileBadge(front, image) {
  const x = -1.46,
    y = 0.36
  softShadow(front, 242, 242, 121, 21, x + 0.025, y - 0.04, 0.01, 0.28)
  const base = mesh(
    front,
    new T.CylinderGeometry(0.62, 0.62, 0.065, 72),
    new T.MeshStandardMaterial({ color: 0xffffff }),
    x,
    y,
    0.045,
  )
  base.rotation.x = Math.PI / 2
  const map = surface(360, 360, (c) => {
    c.fillStyle = 'white'
    c.fillRect(0, 0, 360, 360)
    c.drawImage(image, 0, 0, 360, 360)
  })
  mesh(front, new T.CircleGeometry(0.569, 80), new T.MeshBasicMaterial({ map }), x, y, 0.08)
}
function paperClip(front) {
  const wire = new T.CurvePath()
  const node = (x, y, z = 0.041) => new T.Vector3(x, y, z)
  const line = (a, b) => wire.add(new T.LineCurve3(a, b))
  const turn = (a, b, c, d) => wire.add(new T.CubicBezierCurve3(a, b, c, d))
  line(node(-0.176, -0.44, -0.08), node(-0.176, 0.04, -0.08))
  turn(node(-0.176, 0.04, -0.08), node(-0.176, 0.295, -0.08), node(0.14, 0.295), node(0.14, 0.04))
  line(node(0.14, 0.04), node(0.14, -0.69))
  turn(node(0.14, -0.69), node(0.14, -0.9), node(-0.109, -0.9), node(-0.109, -0.69))
  line(node(-0.109, -0.69), node(-0.109, -0.08))
  turn(node(-0.109, -0.08), node(-0.109, 0.046), node(0.052, 0.046), node(0.052, -0.08))
  line(node(0.052, -0.08), node(0.052, -0.53))
  const tube = new T.TubeGeometry(wire, 152, 0.034, 12, false)
  const brass = new T.MeshPhongMaterial({ color: 0xfcb031, specular: 0xfff7d1, shininess: 24 })
  const clip = mesh(front, tube, brass, 1.57, 1.59, 0)
  clip.rotation.z = 0.088
  mesh(clip, new T.SphereGeometry(0.034, 12, 10), brass, 0.052, -0.53, 0.041)
  const shadow = mesh(
    front,
    tube,
    new T.MeshBasicMaterial({ color: 0x271804, transparent: true, opacity: 0.25, depthWrite: false }),
    1.59,
    1.56,
    -0.034,
  )
  shadow.rotation.z = clip.rotation.z
}

function makeDeck(skyline, avatar) {
  const deck = new T.Group()
  const shape = cardShape()
  const edge = new T.ExtrudeGeometry(shape, {
    depth: 0.046,
    bevelThickness: 0.012,
    bevelSize: 0.013,
    bevelSegments: 3,
  })
  const face = new T.ShapeGeometry(shape)
  const { position, uv } = face.attributes
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, (position.getX(i) * scale) / width + 0.5, (position.getY(i) * scale) / height + 0.5)
  const cards = [0x3e77cf, 0xea9025, 0xfafcff].map((color, i) => {
    const card = new T.Group()
    deck.add(card)
    mesh(card, edge, new T.MeshStandardMaterial({ color, roughness: 0.65 }), 0, 0, -0.06)
    const map = surface(width, height, (c) => (i === 2 ? printProfile(c, skyline) : printStock(c, i === 0)))
    mesh(card, face, new T.MeshBasicMaterial({ map }))
    softShadow(card, width, height, 44, 52, 0.045, -0.115, -0.084, i === 2 ? 0.37 : 0.2)
    if (i === 2) {
      profileBadge(card, avatar)
      paperClip(card)
    }
    return card
  })
  return { deck, cards }
}
async function loadImage(path) {
  const image = new Image()
  image.src = path
  await image.decode()
  return image
}
export async function drawDeck(canvas, context) {
  const [skyline, avatar] = await Promise.all([
    loadImage('/assets/skyline-880.webp'),
    loadImage('/assets/mystery.svg'),
  ])
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const stage = canvas.parentElement
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(29, 5 / 3, 0.1, 30)
  camera.position.z = 12
  scene.add(new T.HemisphereLight(0xffffff, 0xafcbef, 1.72))
  for (const [x, y, z, level] of [
    [-3, 5, 5, 2.15],
    [5, 1, 3, 1.1],
  ]) {
    const light = new T.DirectionalLight(0xfffaf0, level)
    light.position.set(x, y, z)
    scene.add(light)
  }
  const {
    deck,
    cards: [left, right, front],
  } = makeDeck(skyline, avatar)
  scene.add(deck)
  const shadow = softShadow(scene, 920, 26, 13, 82, 0, -2.52, -0.7, 0.27)
  // When the static frame was already visible on a slow connection, continue from it.
  const hasPoster = Number(getComputedStyle(stage.querySelector('img')).opacity) > 0.25
  const start = performance.now() - (hasPoster ? 1050 : 0)
  const turn = stage.closest("button")
  let flip=0, fan=0
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    running=false,
    last = 0
  function draw(time) {
    const age = (time - start) / 1000
    const dt = Math.min(0.06, (time - last) / 1000)
    last = time
    const aim = turn.getAttribute('aria-expanded')==='true' ? 1 : 0
    flip+=(aim-flip)*(1-Math.exp(-dt*13))
    const grabbing=turn.matches(':hover,:focus-visible') || document.querySelector('.play').matches(':hover,:focus-visible')
    fan+=(Number(grabbing)-fan)*(1-Math.exp(-dt*9))
    const spread=(1-Math.pow(Math.max(0,1-age/1.04),4)) * (1+.11*fan-.89*flip)
    const drift = Math.sin(age * 1.52)
    x += (tx - x) * (1 - Math.exp(-dt * 6))
    y += (ty - y) * (1 - Math.exp(-dt * 6))
    camera.position.set(-x*.46,y*.23,12-.21*fan)
    camera.lookAt(-x*.16,y*.08,0)
    deck.rotation.set(-.12+y*.135,.068+x*.16+.032*Math.sin(age*1.05)+flip*Math.PI,-.01+.019*drift)
    deck.scale.setScalar(1-.23*flip)
    deck.position.y = -0.22 * (1 - spread) + 0.075 * drift
    left.position.set(-1.51 * spread, 0.26 * spread, -0.22)
    right.position.set(1.48 * spread, 0.28 * spread, 0)
    front.position.set(0, -.14+.16*fan, .31+.2*fan)
    left.rotation.z = 0.31 * spread + 0.02 * drift
    right.rotation.z = -0.35 * spread - 0.017 * drift
    front.rotation.z = -.062+.09*fan+.123*(1-spread)
    shadow.material.opacity = 0.24 - drift * 0.05
    renderer.render(scene, camera)
  }
  let inView=true
  function animate() {
    const t=performance.now()
    const settled = t-start>1400 && Math.abs(x-tx)+Math.abs(y-ty)<0.008 &&
      Math.abs(flip-Number(turn.getAttribute('aria-expanded')==='true'))<0.005 &&
      Math.abs(fan-Number(turn.matches(':hover,:focus-visible')||document.querySelector('.play').matches(':hover,:focus-visible')))<0.005
    if(t-last>(settled?31:14))draw(t)
  }
  function visibility() {
    const active=!document.hidden && inView
    if(active===running)return
    running=active
    if(active){last=performance.now();gsap.ticker.add(animate)}
    else gsap.ticker.remove(animate)
  }
  const visible = new IntersectionObserver(([e])=>{inView=e.isIntersecting;visibility()})
  visible.observe(stage)
  function resize() {
    if(!stage.clientWidth || !stage.clientHeight)return
    renderer.setPixelRatio(Math.min(devicePixelRatio, stage.clientWidth<500?1.6:1.65))
    renderer.setSize(stage.clientWidth, stage.clientHeight, false)
    camera.aspect = stage.clientWidth / stage.clientHeight
    camera.updateProjectionMatrix()
    draw(performance.now())
  }
  function move(e) {
    if (e.pointerType === 'touch') return
    tx = (e.clientX / innerWidth) * 2 - 1
    ty = (e.clientY / innerHeight) * 2 - 1
  }
  function reset() {
    tx = ty = 0
  }
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  resize()
  stage.classList.add('ready')
  visibility()
  document.addEventListener('visibilitychange', visibility)
  document.addEventListener('pointermove', move)
  document.documentElement.addEventListener('pointerleave', reset)
  canvas.addEventListener('webglcontextlost', dispose)
  function dispose() {
    stage.classList.remove('ready')
    gsap.ticker.remove(animate)
    visible.disconnect()
    observer.disconnect()
    document.removeEventListener('pointermove', move)
    document.removeEventListener('visibilitychange', visibility)
    document.documentElement.removeEventListener('pointerleave', reset)
    canvas.removeEventListener('webglcontextlost', dispose)
    scene.traverse((obj) => {
      obj.geometry?.dispose()
      obj.material?.map?.dispose()
      obj.material?.dispose()
    })
    renderer.dispose()
  }
  return dispose
}
