import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'

// ─── SPEECH QUIPS ────────────────────────────────────────────────
const QUIPS = [
  "With great power comes\ngreat responsibility! 🕷️",
  "Your portfolio is\namazing, Soham! 🔥",
  "I've seen Tony's site.\nYours is better 😄",
  "Need a dev? Hire Soham!\nHe's basically me but coding 💻",
  "Just hanging around... 🕸️",
  "My spider-sense says\nthis portfolio SLAPS! ⚡",
  "THWIP! 🕸️",
  "Soham > Tony Stark\n(at full-stack dev) 😏",
  "404: Bugs not found!\nSoham fixed them all ✅",
  "Hey! Personal space! 😤",
  "Watching your back,\ndeveloper! 🕷️",
  "This site is\nweb-tastic! 🕸️😂",
]

// ─── BUILD 3D SPIDER-MAN WITH THREE.JS ──────────────────────────
function buildSpiderMan(scene: THREE.Scene): THREE.Group {
  const spidey = new THREE.Group()

  // Materials
  const redMat = new THREE.MeshPhongMaterial({
    color: 0xcc1111, emissive: 0x330000, shininess: 80, specular: 0xff4444,
  })
  const blueMat = new THREE.MeshPhongMaterial({
    color: 0x1a2e8c, emissive: 0x050a20, shininess: 60,
  })
  const whiteMat = new THREE.MeshPhongMaterial({
    color: 0xffffff, emissive: 0x888888, shininess: 120, specular: 0xffffff,
  })
  const blackMat = new THREE.MeshPhongMaterial({ color: 0x111111, shininess: 30 })
  const webLineMat = new THREE.MeshPhongMaterial({ color: 0x888888, shininess: 20 })

  // ── HEAD ──
  const headGeo = new THREE.SphereGeometry(0.38, 20, 16)
  const head = new THREE.Mesh(headGeo, redMat)
  head.position.set(0, 1.62, 0)
  head.scale.set(1, 1.08, 1)
  spidey.add(head)

  // Web lines on head (raised ridges)
  for (let i = 0; i < 5; i++) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, 0, 0),
      new THREE.Vector3(0, 0.1, 0.38),
      new THREE.Vector3(0.35, 0, 0),
    ])
    const pts = curve.getPoints(20)
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.008, 4, false)
    const line = new THREE.Mesh(geo, webLineMat)
    line.position.copy(head.position)
    line.rotation.y = (i / 5) * Math.PI * 2
    spidey.add(line)
  }

  // ── EYES (iconic white lenses) ──
  const eyeGeo = new THREE.SphereGeometry(0.12, 12, 8)
  eyeGeo.scale(1.6, 1.0, 0.5)

  const leftEye = new THREE.Mesh(eyeGeo, whiteMat)
  leftEye.position.set(-0.16, 1.68, 0.33)
  leftEye.rotation.y = 0.3
  spidey.add(leftEye)

  const rightEye = new THREE.Mesh(eyeGeo, whiteMat)
  rightEye.position.set(0.16, 1.68, 0.33)
  rightEye.rotation.y = -0.3
  spidey.add(rightEye)

  // Eye glow meshes
  const glowGeo = new THREE.SphereGeometry(0.14, 8, 6)
  glowGeo.scale(1.7, 1.1, 0.4)
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })
  const lGlow = new THREE.Mesh(glowGeo, glowMat)
  lGlow.position.copy(leftEye.position)
  lGlow.rotation.y = 0.3
  spidey.add(lGlow)
  const rGlow = new THREE.Mesh(glowGeo, glowMat.clone())
  rGlow.position.copy(rightEye.position)
  rGlow.rotation.y = -0.3
  spidey.add(rGlow)

  // ── TORSO ──
  const torsoGeo = new THREE.CapsuleGeometry(0.32, 0.65, 8, 12)
  const torso = new THREE.Mesh(torsoGeo, redMat)
  torso.position.set(0, 0.95, 0)
  spidey.add(torso)

  // Blue chest panel
  const chestGeo = new THREE.SphereGeometry(0.28, 12, 8)
  chestGeo.scale(1, 0.7, 0.5)
  const chest = new THREE.Mesh(chestGeo, blueMat)
  chest.position.set(0, 1.0, 0.18)
  spidey.add(chest)

  // Spider emblem on chest
  const emblemGroup = new THREE.Group()
  emblemGroup.position.set(0, 1.0, 0.32)
  // body of spider
  const spiderBodyGeo = new THREE.SphereGeometry(0.06, 8, 6)
  spiderBodyGeo.scale(1, 1.5, 0.5)
  const emblemBlack = new THREE.MeshBasicMaterial({ color: 0x000000 })
  const spiderBody = new THREE.Mesh(spiderBodyGeo, emblemBlack)
  emblemGroup.add(spiderBody)
  // legs of spider
  for (let i = 0; i < 4; i++) {
    const legGeo = new THREE.CylinderGeometry(0.008, 0.005, 0.12, 4)
    const leg = new THREE.Mesh(legGeo, emblemBlack)
    const side = i < 2 ? -1 : 1
    leg.position.set(side * 0.07, (i % 2 === 0 ? 0.04 : -0.04), 0)
    leg.rotation.z = side * (i % 2 === 0 ? 0.7 : -0.7)
    emblemGroup.add(leg)
  }
  spidey.add(emblemGroup)

  // ── HIPS ──
  const hipsGeo = new THREE.CapsuleGeometry(0.26, 0.2, 6, 8)
  const hips = new THREE.Mesh(hipsGeo, blueMat)
  hips.position.set(0, 0.55, 0)
  spidey.add(hips)

  // ── UPPER ARMS ──
  const makeUpperArm = (side: number) => {
    const geo = new THREE.CapsuleGeometry(0.09, 0.35, 6, 8)
    const mesh = new THREE.Mesh(geo, redMat)
    mesh.position.set(side * 0.44, 1.1, 0)
    mesh.rotation.z = side * 0.5
    return mesh
  }
  const leftUpperArm = makeUpperArm(-1)
  const rightUpperArm = makeUpperArm(1)
  spidey.add(leftUpperArm, rightUpperArm)

  // ── FOREARMS ──
  const makeForeArm = (side: number) => {
    const geo = new THREE.CapsuleGeometry(0.075, 0.32, 6, 8)
    const mesh = new THREE.Mesh(geo, redMat)
    mesh.position.set(side * 0.68, 0.88, 0.06)
    mesh.rotation.z = side * 0.9
    mesh.rotation.x = 0.3
    return mesh
  }
  spidey.add(makeForeArm(-1), makeForeArm(1))

  // ── HANDS ──
  const makeHand = (side: number) => {
    const geo = new THREE.SphereGeometry(0.08, 8, 6)
    const mesh = new THREE.Mesh(geo, redMat)
    mesh.position.set(side * 0.88, 0.7, 0.14)
    return mesh
  }
  spidey.add(makeHand(-1), makeHand(1))

  // ── UPPER LEGS ──
  const makeUpperLeg = (side: number) => {
    const geo = new THREE.CapsuleGeometry(0.11, 0.42, 6, 8)
    const mesh = new THREE.Mesh(geo, blueMat)
    mesh.position.set(side * 0.2, 0.22, 0)
    mesh.rotation.z = side * 0.15
    return mesh
  }
  spidey.add(makeUpperLeg(-1), makeUpperLeg(1))

  // ── LOWER LEGS ──
  const makeLowerLeg = (side: number) => {
    const geo = new THREE.CapsuleGeometry(0.09, 0.4, 6, 8)
    const mesh = new THREE.Mesh(geo, redMat)
    mesh.position.set(side * 0.22, -0.24, 0.04)
    return mesh
  }
  spidey.add(makeLowerLeg(-1), makeLowerLeg(1))

  // ── BOOTS ──
  const makeBoot = (side: number) => {
    const geo = new THREE.SphereGeometry(0.12, 8, 6)
    geo.scale(1, 0.8, 1.3)
    const mesh = new THREE.Mesh(geo, redMat)
    mesh.position.set(side * 0.22, -0.5, 0.05)
    return mesh
  }
  spidey.add(makeBoot(-1), makeBoot(1))

  // ── WEB SHOOTER (wrist detail) ──
  const makeWebShooter = (side: number) => {
    const geo = new THREE.BoxGeometry(0.06, 0.04, 0.09)
    const mesh = new THREE.Mesh(geo, blackMat)
    mesh.position.set(side * 0.88, 0.72, 0.18)
    return mesh
  }
  spidey.add(makeWebShooter(-1), makeWebShooter(1))

  // Scale whole figure
  spidey.scale.setScalar(0.85)

  scene.add(spidey)
  return spidey
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────
type Mode = 'swing' | 'crawl_top' | 'crawl_bottom' | 'crawl_left' | 'crawl_right' | 'follow' | 'flee' | 'idle'

interface BubbleState { text: string; visible: boolean }

export default function SpiderMan3D() {
  const [active, setActive] = useState(false)
  const [bubble, setBubble] = useState<BubbleState>({ text: '', visible: false })
  const [bubblePos, setBubblePos] = useState({ x: 100, y: 100 })
  const [btnPulse, setBtnPulse] = useState(false)

  const mountRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const spideyRef = useRef<THREE.Group | null>(null)
  const rafRef = useRef<number>(0)

  // Physics state
  const stateRef = useRef({
    mode: 'swing' as Mode,
    // swing pendulum
    angle: Math.PI * 0.3,
    angVel: -0.018,
    ropeLength: 4.5,
    anchorX: 0,  // in world units
    // screen pos (NDC -1..1)
    x: 0.0,
    y: 0.2,
    // crawl
    crawlT: 0,
    crawlFrom: { x: 0, y: 0 },
    crawlTo: { x: 0, y: 0 },
    // follow
    targetX: 0,
    targetY: 0,
    // timer
    modeTimer: 200,
    frame: 0,
    // web points (screen space)
    webPts: [] as { x: number; y: number; a: number }[],
    lastWebX: 0,
    lastWebY: 0,
    // limb animation
    limbT: 0,
    direction: 1,
  })

  // Mouse tracking (NDC)
  const mouseNDC = useRef({ x: 0, y: 0 })
  useEffect(() => {
    if (!active) return
    const onMove = (e: MouseEvent) => {
      mouseNDC.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [active])

  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | undefined | null>(null)
  const showBubble = useCallback((screenX: number, screenY: number, text?: string) => {
    const msg = text ?? QUIPS[Math.floor(Math.random() * QUIPS.length)]
    setBubble({ text: msg, visible: true })
    setBubblePos({ x: Math.max(10, Math.min(screenX - 90, window.innerWidth - 210)), y: Math.max(10, screenY - 110) })
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current)
    bubbleTimer.current = setTimeout(() => setBubble(b => ({ ...b, visible: false })), 3800)
  }, [])

  // Convert NDC to screen px
  const ndcToScreen = (nx: number, ny: number) => ({
    x: (nx + 1) / 2 * window.innerWidth,
    y: (-ny + 1) / 2 * window.innerHeight,
  })

  // ── Init Three.js ──
  useEffect(() => {
    if (!active || !mountRef.current) return

    const W = window.innerWidth, H = window.innerHeight
    const currentMount = mountRef.current

    // Scene
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera — orthographic feel via far perspective
    const camera = new THREE.PerspectiveCamera(20, W / H, 0.1, 100)
    camera.position.set(0, 0, 18)
    cameraRef.current = camera

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambient)
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2)
    dirLight.position.set(5, 8, 6)
    scene.add(dirLight)
    const pointLight = new THREE.PointLight(0xff4444, 0.8, 20)
    pointLight.position.set(-3, 4, 5)
    scene.add(pointLight)
    const rimLight = new THREE.DirectionalLight(0x4488ff, 0.5)
    rimLight.position.set(-5, -2, -3)
    scene.add(rimLight)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    currentMount.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Spider-Man model
    const spidey = buildSpiderMan(scene)
    spideyRef.current = spidey

    // Resize handler
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // ── Web line canvas overlay ──
    const webCanvas = document.createElement('canvas')
    webCanvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:997;'
    webCanvas.width = W; webCanvas.height = H
    document.body.appendChild(webCanvas)
    const webCtx = webCanvas.getContext('2d')!
    const resizeWeb = () => { webCanvas.width = window.innerWidth; webCanvas.height = window.innerHeight }
    window.addEventListener('resize', resizeWeb)

    // ── Animation loop ──
    const st = stateRef.current

    let frame = 0
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate)
      frame++
      st.frame = frame
      st.limbT += 0.06

      const sw = window.innerWidth, sh = window.innerHeight
      const camH2 = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2
      const camW2 = camH2 * (sw / sh)

      // ── Mode state machine ──
      if (st.mode === 'swing') {
        // Pendulum physics
        st.angVel += -0.004 * Math.sin(st.angle)
        st.angVel *= 0.998
        st.angle += st.angVel

        if (Math.abs(st.angle) > 1.1) st.angVel *= -0.85

        const ax = st.anchorX
        const ay = camH2 / 2 - 0.3
        st.x = (ax + Math.sin(st.angle) * st.ropeLength) / (camW2 / 2)
        st.y = (ay - Math.cos(Math.abs(st.angle)) * st.ropeLength) / (camH2 / 2)
        st.direction = st.angVel > 0 ? 1 : -1

        // Clamp
        st.x = Math.max(-0.85, Math.min(0.85, st.x))
        st.y = Math.max(-0.9, Math.min(0.85, st.y))

        // Mode switch
        st.modeTimer--
        if (st.modeTimer <= 0) {
          const r = Math.random()
          if (r < 0.2) {
            st.mode = 'crawl_' + ['top','bottom','left','right'][Math.floor(Math.random()*4)] as Mode
            st.crawlFrom = { x: st.x, y: st.y }
            const e = st.mode.split('_')[1]
            if (e==='top') st.crawlTo = { x: Math.random()*1.4-0.7, y: 0.88 }
            else if (e==='bottom') st.crawlTo = { x: Math.random()*1.4-0.7, y: -0.88 }
            else if (e==='left') st.crawlTo = { x: -0.88, y: Math.random()*1.2-0.6 }
            else st.crawlTo = { x: 0.88, y: Math.random()*1.2-0.6 }
            st.crawlT = 0
          } else if (r < 0.35) {
            st.mode = 'follow'; st.modeTimer = 160
          } else if (r < 0.45) {
            st.mode = 'flee'; st.modeTimer = 120
          } else {
            st.modeTimer = 280 + Math.floor(Math.random() * 120)
          }
        }

      } else if (st.mode.startsWith('crawl')) {
        st.crawlT += 0.016
        const t = Math.min(st.crawlT, 1)
        const ease = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2
        st.x = st.crawlFrom.x + (st.crawlTo.x - st.crawlFrom.x) * ease
        st.y = st.crawlFrom.y + (st.crawlTo.y - st.crawlFrom.y) * ease
        st.direction = st.crawlTo.x > st.crawlFrom.x ? 1 : -1

        if (t >= 1) {
          const scr = ndcToScreen(st.x, st.y)
          showBubble(scr.x, scr.y)
          st.mode = 'swing'
          st.angle = (st.x * camW2/2 - st.anchorX) / st.ropeLength
          st.angVel = 0.01 * st.direction
          st.modeTimer = 200 + Math.floor(Math.random()*100)
        }

      } else if (st.mode === 'follow') {
        const mx = mouseNDC.current.x, my = mouseNDC.current.y
        st.x += (mx - st.x) * 0.04
        st.y += (my - st.y) * 0.04
        st.direction = mx > st.x ? 1 : -1
        st.modeTimer--
        if (st.modeTimer <= 0) {
          const scr = ndcToScreen(st.x, st.y)
          showBubble(scr.x, scr.y, "Gotcha! 🕸️")
          st.mode = 'swing'
          st.angle = (st.x * camW2/2 - st.anchorX) / st.ropeLength
          st.angVel = 0.015 * st.direction
          st.modeTimer = 200
        }

      } else if (st.mode === 'flee') {
        const mx = mouseNDC.current.x, my = mouseNDC.current.y
        const dx = st.x - mx, dy = st.y - my
        const d = Math.sqrt(dx*dx+dy*dy) || 0.01
        st.x += (dx/d) * 0.05
        st.y += (dy/d) * 0.05
        st.x = Math.max(-0.85, Math.min(0.85, st.x))
        st.y = Math.max(-0.85, Math.min(0.85, st.y))
        st.direction = dx > 0 ? 1 : -1
        st.modeTimer--
        if (st.modeTimer <= 0) {
          const scr = ndcToScreen(st.x, st.y)
          showBubble(scr.x, scr.y, "Hey! Personal space! 😤")
          st.mode = 'swing'
          st.angle = (st.x * camW2/2 - st.anchorX) / st.ropeLength
          st.angVel = 0.015 * st.direction
          st.modeTimer = 200
        }
      }

      // ── Position spidey ──
      if (spidey) {
        const wx = st.x * camW2 / 2
        const wy = st.y * camH2 / 2
        spidey.position.x = wx
        spidey.position.y = wy
        spidey.position.z = 0

        // Direction
        const targetRotY = st.direction < 0 ? Math.PI : 0
        spidey.rotation.y += (targetRotY - spidey.rotation.y) * 0.12

        // Swing tilt
        if (st.mode === 'swing') {
          spidey.rotation.z = -st.angle * 0.4
          spidey.rotation.x = 0
        } else if (st.mode.startsWith('crawl')) {
          spidey.rotation.z = 0
          spidey.rotation.x = Math.sin(st.limbT * 2) * 0.08
        } else {
          spidey.rotation.z *= 0.9
          spidey.rotation.x = 0
        }

        // Limb animation — bob torso
        const children = spidey.children
        if (children.length > 0) {
          const swingBob = st.mode === 'swing' ? Math.sin(st.limbT) * 0.04 : 0
          const crawlBob = st.mode.startsWith('crawl') ? Math.abs(Math.sin(st.limbT * 3)) * 0.06 : 0
          spidey.position.y += swingBob + crawlBob
        }
      }

      // ── Draw web lines on canvas ──
      webCtx.clearRect(0, 0, webCanvas.width, webCanvas.height)

      // Current swing web
      if (st.mode === 'swing') {
        const anchorScreenX = sw / 2
        const anchorScreenY = 0
        const spideyScreenX = (st.x + 1) / 2 * sw
        const spideyScreenY = (-st.y + 1) / 2 * sh

        // Catenary-style web
        webCtx.beginPath()
        webCtx.moveTo(anchorScreenX, anchorScreenY)
        // Curve through control point
        const cpx = (anchorScreenX + spideyScreenX) / 2 + Math.sin(st.angle * 2) * 30
        const cpy = (anchorScreenY + spideyScreenY) / 2 - 20
        webCtx.quadraticCurveTo(cpx, cpy, spideyScreenX, spideyScreenY)
        webCtx.strokeStyle = 'rgba(200,220,255,0.75)'
        webCtx.lineWidth = 1.5
        webCtx.stroke()

        // Web sparkle at anchor
        webCtx.beginPath()
        webCtx.arc(anchorScreenX, anchorScreenY, 3, 0, Math.PI * 2)
        webCtx.fillStyle = 'rgba(200,220,255,0.9)'
        webCtx.fill()
      }

      // Crawl web trail
      const spX = (st.x + 1) / 2 * sw
      const spY = (-st.y + 1) / 2 * sh
      const dx2 = spX - st.lastWebX, dy2 = spY - st.lastWebY
      if (Math.sqrt(dx2*dx2 + dy2*dy2) > 35 && frame % 6 === 0) {
        st.webPts.push({ x: st.lastWebX, y: st.lastWebY, a: 0.55 })
        st.lastWebX = spX; st.lastWebY = spY
        if (st.webPts.length > 14) st.webPts.shift()
      }
      // Fade & draw trail
      for (let i = 0; i < st.webPts.length - 1; i++) {
        const p1 = st.webPts[i], p2 = st.webPts[i+1]
        p1.a -= 0.004
        if (p1.a <= 0) continue
        webCtx.beginPath()
        webCtx.moveTo(p1.x, p1.y)
        webCtx.lineTo(p2.x, p2.y)
        webCtx.strokeStyle = `rgba(190,210,255,${p1.a})`
        webCtx.lineWidth = 0.9
        webCtx.stroke()
      }
      st.webPts = st.webPts.filter(p => p.a > 0)

      renderer.render(scene, camera)
    }

    // Initial quip
    setTimeout(() => showBubble(window.innerWidth * 0.55, window.innerHeight * 0.3, "I'm here to watch\nover your portfolio! 🕷️"), 800)

    // Periodic quips
    const quipInterval = setInterval(() => {
      if (Math.random() < 0.4) {
        const scr = ndcToScreen(stateRef.current.x, stateRef.current.y)
        showBubble(scr.x, scr.y)
      }
    }, 10000)

    animate()

    return () => {
      cancelAnimationFrame(rafRef.current)
      clearInterval(quipInterval)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('resize', resizeWeb)
      renderer.dispose()
      if (renderer.domElement.parentNode === currentMount) {
        currentMount.removeChild(renderer.domElement)
      }
      if (webCanvas.parentNode) webCanvas.parentNode.removeChild(webCanvas)
    }
  }, [active, showBubble])

  // Pulse button hint after 3s
  useEffect(() => {
    const t = setTimeout(() => setBtnPulse(true), 3000)
    const t2 = setTimeout(() => setBtnPulse(false), 8000)
    return () => { clearTimeout(t); clearTimeout(t2) }
  }, [])

  // Click spidey to trigger quip
  const handleSpideyClick = () => {
    const scr = ndcToScreen(stateRef.current.x, stateRef.current.y)
    showBubble(scr.x, scr.y)
  }

  return (
    <>
      {/* Three.js mount — only when active */}
      {active && (
        <div
          ref={mountRef}
          onClick={handleSpideyClick}
          style={{
            position: 'fixed', inset: 0,
            zIndex: 998, pointerEvents: 'none',
          }}
        />
      )}

      {/* Speech bubble */}
      {active && bubble.visible && (
        <div
          style={{
            position: 'fixed',
            left: bubblePos.x,
            top: bubblePos.y,
            zIndex: 1002,
            pointerEvents: 'none',
            animation: 'spideyBubblePop 0.28s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        >
          <div style={{
            background: 'white',
            color: '#1a1a2e',
            padding: '11px 15px',
            borderRadius: 16,
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "'Comic Sans MS','Chalkboard SE',cursive",
            lineHeight: 1.5,
            maxWidth: 195,
            boxShadow: '0 6px 30px rgba(0,0,0,0.45), 0 0 0 3px #cc1111',
            whiteSpace: 'pre-line',
            position: 'relative',
          }}>
            {bubble.text}
            {/* Tail */}
            <div style={{
              position: 'absolute', bottom: -10, left: 22,
              borderLeft: '9px solid transparent',
              borderRight: '9px solid transparent',
              borderTop: '11px solid white',
            }}/>
            <div style={{
              position: 'absolute', bottom: -14, left: 19,
              borderLeft: '12px solid transparent',
              borderRight: '12px solid transparent',
              borderTop: '14px solid #cc1111',
              zIndex: -1,
            }}/>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setActive(v => !v)}
        style={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          zIndex: 1003,
          width: 58,
          height: 58,
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          background: active
            ? 'linear-gradient(135deg,#cc1111,#880008)'
            : 'linear-gradient(135deg,#1a2e8c,#0d1a52)',
          boxShadow: active
            ? '0 0 0 3px rgba(204,17,17,0.4), 0 8px 30px rgba(204,17,17,0.6)'
            : btnPulse
              ? '0 0 0 6px rgba(26,46,140,0.25), 0 8px 30px rgba(26,46,140,0.5)'
              : '0 0 0 3px rgba(26,46,140,0.3), 0 8px 25px rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          transform: btnPulse && !active ? 'scale(1.12)' : 'scale(1)',
          animation: btnPulse && !active ? 'spideyBtnPulse 1.2s ease-in-out infinite' : 'none',
        }}
        title={active ? 'Hide Spider-Man' : 'Summon Spider-Man! 🕷️'}
      >
        {/* Spider-Man icon SVG */}
        <svg viewBox="0 0 36 36" width="34" height="34">
          {/* Red base */}
          <circle cx="18" cy="18" r="17" fill={active ? '#880008' : '#1a2e8c'}/>
          {/* Web lines */}
          <line x1="18" y1="1" x2="18" y2="35" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <line x1="1" y1="18" x2="35" y2="18" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <line x1="5" y1="5" x2="31" y2="31" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          <line x1="31" y1="5" x2="5" y2="31" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          {/* Spider body */}
          <ellipse cx="18" cy="18" rx="4" ry="5.5" fill="white" opacity="0.9"/>
          <ellipse cx="18" cy="22" rx="3" ry="3.5" fill="white" opacity="0.9"/>
          {/* Spider legs */}
          <line x1="14" y1="17" x2="8" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          <line x1="14" y1="19" x2="7" y2="18" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          <line x1="14" y1="21" x2="8" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          <line x1="22" y1="17" x2="28" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          <line x1="22" y1="19" x2="29" y2="18" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          <line x1="22" y1="21" x2="28" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
          {/* Eyes */}
          {active ? (
            <>
              <ellipse cx="14.5" cy="13" rx="3.5" ry="2.5" fill="white" opacity="0.95"/>
              <ellipse cx="21.5" cy="13" rx="3.5" ry="2.5" fill="white" opacity="0.95"/>
            </>
          ) : (
            <>
              <ellipse cx="14.5" cy="13" rx="3.5" ry="2.5" fill="rgba(255,255,255,0.6)"/>
              <ellipse cx="21.5" cy="13" rx="3.5" ry="2.5" fill="rgba(255,255,255,0.6)"/>
            </>
          )}
        </svg>
      </button>

      {/* Tooltip hint when not active */}
      {!active && btnPulse && (
        <div style={{
          position: 'fixed', bottom: 94, right: 20, zIndex: 1003,
          background: 'rgba(0,0,0,0.85)', color: 'white',
          padding: '6px 12px', borderRadius: 8,
          fontSize: 12, fontFamily: 'Share Tech Mono, monospace',
          whiteSpace: 'nowrap', pointerEvents: 'none',
          border: '1px solid rgba(204,17,17,0.5)',
          animation: 'spideyBubblePop 0.3s ease',
        }}>
          🕷️ Summon Spider-Man!
        </div>
      )}

      <style>{`
        @keyframes spideyBubblePop {
          from { transform: scale(0.4) translateY(10px); opacity: 0; }
          to   { transform: scale(1) translateY(0);      opacity: 1; }
        }
        @keyframes spideyBtnPulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(26,46,140,0.3), 0 8px 25px rgba(0,0,0,0.5); }
          50%     { box-shadow: 0 0 0 10px rgba(26,46,140,0.15), 0 8px 35px rgba(26,46,140,0.4); }
        }
      `}</style>
    </>
  )
}
