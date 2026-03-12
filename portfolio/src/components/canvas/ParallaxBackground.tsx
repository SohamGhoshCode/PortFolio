import { useEffect, useRef } from 'react'

export const ParallaxBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let W = canvas.width  = window.innerWidth
    let H = canvas.height = window.innerHeight
    let frame = 0
    let mouseX = W / 2, mouseY = H / 2
    let targetMX = W / 2, targetMY = H / 2
    let scrollY = 0

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    const onMouse  = (e: MouseEvent) => { targetMX = e.clientX; targetMY = e.clientY }
    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    // ── STARS ──────────────────────────────────────────────────────
    interface Star { x:number; y:number; z:number; r:number; bright:number; twinkleSpeed:number; color:string }
    const STAR_COLORS = ['255,255,255','200,220,255','255,200,180','180,200,255','255,240,200']
    const stars: Star[] = Array.from({ length: 320 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      bright: Math.random(),
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }))

    // ── AURORA BANDS ───────────────────────────────────────────────
    interface AuroraBand { y:number; hue:number; speed:number; width:number; phase:number }
    const auroraB: AuroraBand[] = [
      { y: H * 0.15, hue: 165, speed: 0.004, width: 0.55, phase: 0 },
      { y: H * 0.28, hue: 280, speed: 0.003, width: 0.45, phase: 2.1 },
      { y: H * 0.08, hue: 200, speed: 0.005, width: 0.35, phase: 4.2 },
    ]

    // ── FLOATING PARTICLES ─────────────────────────────────────────
    interface FP { x:number; y:number; vx:number; vy:number; r:number; hue:number; alpha:number; phase:number }
    const floatP: FP[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: -Math.random() * 0.6 - 0.15,
      r: Math.random() * 2.2 + 0.4,
      hue: [185, 270, 330, 45][Math.floor(Math.random() * 4)],
      alpha: Math.random() * 0.5 + 0.15,
      phase: Math.random() * Math.PI * 2,
    }))

    // ── SHOOTING STARS ─────────────────────────────────────────────
    interface SS { x:number; y:number; vx:number; vy:number; len:number; life:number; maxLife:number; hue:number }
    const shooters: SS[] = []
    let nextShoot = 180

    // ── CITY LAYER (dark silhouette with lit windows) ──────────────
    interface Building { x:number; w:number; h:number; windows:{wx:number;wy:number;ww:number;wh:number;lit:boolean;hue:number}[] }
    const buildings: Building[] = []
    const buildCity = () => {
      buildings.length = 0
      let bx = 0
      while (bx < W + 80) {
        const bw = Math.random() * 55 + 25
        const bh = Math.random() * H * 0.28 + H * 0.06
        const wins: Building['windows'] = []
        const cols = Math.floor(bw / 12)
        const rows = Math.floor(bh / 16)
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            wins.push({
              wx: c * 12 + 4, wy: r * 16 + 5,
              ww: 6, wh: 8,
              lit: Math.random() > 0.42,
              hue: Math.random() > 0.7 ? 185 : Math.random() > 0.5 ? 45 : 280,
            })
          }
        }
        buildings.push({ x: bx, w: bw, h: bh, windows: wins })
        bx += bw + Math.random() * 4
      }
    }
    buildCity()

    // ── LENS FLARE POSITIONS ───────────────────────────────────────
    const flares = [
      { x: W * 0.15, y: H * 0.12, hue: 185, intensity: 0.4 },
      { x: W * 0.82, y: H * 0.08, hue: 280, intensity: 0.35 },
    ]

    // ── HOLOGRAPHIC RINGS ──────────────────────────────────────────
    interface HRing { x:number; y:number; r:number; maxR:number; alpha:number; hue:number; speed:number }
    const hrings: HRing[] = []
    let nextRing = 240

    const raf = { id: 0 }

    const drawLensFlare = (fx: number, fy: number, hue: number, intensity: number, t: number) => {
      const pulse = intensity * (0.7 + 0.3 * Math.sin(t * 0.03))
      const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 90)
      g.addColorStop(0, `hsla(${hue},100%,90%,${pulse * 0.8})`)
      g.addColorStop(0.15, `hsla(${hue},100%,70%,${pulse * 0.4})`)
      g.addColorStop(0.5,  `hsla(${hue},80%,55%,${pulse * 0.12})`)
      g.addColorStop(1,    `hsla(${hue},60%,40%,0)`)
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 90, 0, Math.PI * 2); ctx.fill()
      // streak
      ctx.save(); ctx.globalAlpha = pulse * 0.18
      ctx.strokeStyle = `hsl(${hue},100%,90%)`; ctx.lineWidth = 1
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
        ctx.beginPath()
        ctx.moveTo(fx + Math.cos(a) * 10, fy + Math.sin(a) * 10)
        ctx.lineTo(fx + Math.cos(a) * 80, fy + Math.sin(a) * 5)
        ctx.stroke()
      }
      ctx.restore()
    }

    const loop = () => {
      raf.id = requestAnimationFrame(loop)
      frame++

      // Smooth mouse
      mouseX += (targetMX - mouseX) * 0.04
      mouseY += (targetMY - mouseY) * 0.04
      const px = (mouseX / W - 0.5), py = (mouseY / H - 0.5)
      const scrollFrac = Math.min(scrollY / (document.body.scrollHeight - H), 1)

      // ── DEEP SPACE BACKGROUND ─────────────────────────────────
      ctx.fillStyle = '#000308'
      ctx.fillRect(0, 0, W, H)

      // Gradient sky — deep blue to dark navy
      const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.75)
      skyG.addColorStop(0,   '#000820')
      skyG.addColorStop(0.3, '#020d30')
      skyG.addColorStop(0.6, '#040818')
      skyG.addColorStop(1,   '#010208')
      ctx.fillStyle = skyG; ctx.fillRect(0, 0, W, H * 0.75)

      // ── AURORA BOREALIS ────────────────────────────────────────
      ctx.save()
      auroraB.forEach(band => {
        band.phase += band.speed
        const yOff = band.y + Math.sin(band.phase) * H * 0.04 + py * 30
        const gHeight = H * band.width

        for (let x2 = 0; x2 < W; x2 += 3) {
          const wave = Math.sin(x2 * 0.008 + band.phase * 2.5) * 0.5
                     + Math.sin(x2 * 0.003 + band.phase) * 0.5
          const yShift = wave * gHeight * 0.18 + px * 25
          const localAlpha = (Math.sin(x2 * 0.006 + band.phase * 1.5) * 0.5 + 0.5) * 0.06
          if (localAlpha < 0.005) continue

          const ag = ctx.createLinearGradient(x2, yOff + yShift - gHeight * 0.1, x2, yOff + yShift + gHeight)
          const h1 = band.hue + wave * 30
          ag.addColorStop(0,   `hsla(${h1},100%,65%,0)`)
          ag.addColorStop(0.2, `hsla(${h1},95%,60%,${localAlpha * 0.7})`)
          ag.addColorStop(0.5, `hsla(${h1+20},90%,55%,${localAlpha})`)
          ag.addColorStop(0.8, `hsla(${h1+40},85%,50%,${localAlpha * 0.5})`)
          ag.addColorStop(1,   `hsla(${h1},80%,45%,0)`)
          ctx.fillStyle = ag
          ctx.fillRect(x2, yOff + yShift - gHeight * 0.1, 3, gHeight * 1.1)
        }
      })
      ctx.restore()

      // ── STARS ──────────────────────────────────────────────────
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        const tw = Math.sin(frame * s.twinkleSpeed + s.bright * 10) * 0.5 + 0.5
        const alpha = s.bright * 0.4 + tw * 0.6
        const sx = s.x + px * s.z * -35
        const sy = s.y + py * s.z * -20 + scrollFrac * s.z * -60
        const displayR = s.r * (0.4 + s.z * 0.8)
        ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.2, displayR), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color},${alpha * (0.35 + s.z * 0.65)})`
        ctx.fill()
        // Bright star cross
        if (s.r > 1.1 && tw > 0.7) {
          ctx.save(); ctx.globalAlpha = (tw - 0.7) * alpha * 0.5
          ctx.strokeStyle = `rgba(${s.color},1)`; ctx.lineWidth = 0.5
          for (let a2 = 0; a2 < 4; a2++) {
            ctx.beginPath()
            ctx.moveTo(sx, sy)
            ctx.lineTo(sx + Math.cos(a2 * Math.PI/2) * displayR * 4, sy + Math.sin(a2 * Math.PI/2) * displayR * 4)
            ctx.stroke()
          }
          ctx.restore()
        }
      }

      // ── SHOOTING STARS ─────────────────────────────────────────
      nextShoot--
      if (nextShoot <= 0) {
        shooters.push({ x: Math.random() * W, y: Math.random() * H * 0.5,
          vx: 6 + Math.random() * 5, vy: 2 + Math.random() * 4,
          len: 80 + Math.random() * 80, life: 0, maxLife: 50 + Math.random() * 40,
          hue: [185,280,45,0][Math.floor(Math.random()*4)] })
        nextShoot = 160 + Math.random() * 200
      }
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s2 = shooters[i]; s2.life++; s2.x += s2.vx; s2.y += s2.vy
        if (s2.life > s2.maxLife || s2.x > W + 200 || s2.y > H + 200) { shooters.splice(i,1); continue }
        const p2 = s2.life / s2.maxLife
        const a2 = p2 < 0.2 ? p2/0.2 : p2 > 0.7 ? (1-p2)/0.3 : 1
        ctx.save()
        const sg = ctx.createLinearGradient(s2.x, s2.y, s2.x - s2.vx/7*s2.len, s2.y - s2.vy/7*s2.len)
        sg.addColorStop(0, `hsla(${s2.hue},100%,90%,${a2*0.9})`)
        sg.addColorStop(0.3, `hsla(${s2.hue},90%,70%,${a2*0.4})`)
        sg.addColorStop(1, `hsla(${s2.hue},80%,60%,0)`)
        ctx.strokeStyle = sg; ctx.lineWidth = 1.5 * a2; ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(s2.x, s2.y); ctx.lineTo(s2.x - s2.vx/7*s2.len, s2.y - s2.vy/7*s2.len); ctx.stroke()
        ctx.beginPath(); ctx.arc(s2.x, s2.y, 2*a2, 0, Math.PI*2); ctx.fillStyle=`hsla(${s2.hue},100%,95%,${a2})`; ctx.fill()
        ctx.restore()
      }

      // ── LENS FLARES ────────────────────────────────────────────
      flares.forEach(f => { f.x = (f.x === W*0.15 ? W*0.15 : W*0.82); drawLensFlare(f.x + px*-20, f.y + py*-12, f.hue, f.intensity, frame) })

      // ── HOLOGRAPHIC RINGS ─────────────────────────────────────
      nextRing--
      if (nextRing <= 0) {
        hrings.push({ x: Math.random()*W*0.8+W*0.1, y: Math.random()*H*0.5, r:0, maxR: 120+Math.random()*180, alpha: 0.5, hue:[185,280,45][Math.floor(Math.random()*3)], speed: 1.2+Math.random()*1.5 })
        nextRing = 120 + Math.random() * 180
      }
      for (let i = hrings.length-1; i>=0; i--) {
        const hr = hrings[i]; hr.r += hr.speed; hr.alpha -= 0.004
        if (hr.alpha <= 0) { hrings.splice(i,1); continue }
        ctx.save(); ctx.globalAlpha = hr.alpha
        ctx.strokeStyle = `hsl(${hr.hue},100%,70%)`; ctx.lineWidth = 1.5
        ctx.shadowColor = `hsl(${hr.hue},100%,70%)`; ctx.shadowBlur = 8
        ctx.beginPath(); ctx.arc(hr.x, hr.y, hr.r, 0, Math.PI*2); ctx.stroke()
        ctx.lineWidth = 0.5; ctx.globalAlpha = hr.alpha * 0.3
        ctx.beginPath(); ctx.arc(hr.x, hr.y, hr.r * 0.7, 0, Math.PI*2); ctx.stroke()
        ctx.restore()
      }

      // ── FLOATING PARTICLES ─────────────────────────────────────
      for (let i = 0; i < floatP.length; i++) {
        const p3 = floatP[i]
        p3.x += p3.vx + Math.sin(frame * 0.008 + p3.phase) * 0.3
        p3.y += p3.vy
        if (p3.y < -10) { p3.y = H + 10; p3.x = Math.random() * W }
        if (p3.x < 0) p3.x = W; if (p3.x > W) p3.x = 0
        const pulse2 = Math.sin(frame * 0.02 + p3.phase) * 0.3 + 0.7
        ctx.save()
        ctx.shadowColor = `hsl(${p3.hue},100%,65%)`; ctx.shadowBlur = 6
        ctx.beginPath(); ctx.arc(p3.x, p3.y, p3.r * pulse2, 0, Math.PI*2)
        ctx.fillStyle = `hsla(${p3.hue},100%,70%,${p3.alpha * pulse2})`; ctx.fill()
        ctx.restore()
      }

      // ── CITY SILHOUETTE ────────────────────────────────────────
      const cityY = H - H * 0.18
      const cityPX = px * 18
      // Distant glow behind city
      const cityGlow = ctx.createLinearGradient(0, cityY - 60, 0, H)
      cityGlow.addColorStop(0, 'rgba(0,180,255,0.0)')
      cityGlow.addColorStop(0.3, 'rgba(0,120,200,0.06)')
      cityGlow.addColorStop(0.7, 'rgba(0,80,160,0.12)')
      cityGlow.addColorStop(1, 'rgba(0,40,120,0.18)')
      ctx.fillStyle = cityGlow; ctx.fillRect(0, cityY - 60, W, H - cityY + 60)

      // Buildings
      buildings.forEach(b => {
        const bTop = H - b.h
        ctx.fillStyle = '#030810'
        ctx.fillRect(b.x + cityPX, bTop, b.w, b.h)
        // Lit windows
        b.windows.forEach(w => {
          if (!w.lit) return
          const wx2 = b.x + w.wx + cityPX, wy2 = bTop + w.wy
          const wink = Math.sin(frame * 0.002 + b.x * 0.05 + w.wy * 0.1) > 0.98
          if (wink) return
          ctx.fillStyle = `hsla(${w.hue},80%,75%,0.65)`
          ctx.fillRect(wx2, wy2, w.ww, w.wh)
          ctx.shadowColor = `hsl(${w.hue},80%,75%)`; ctx.shadowBlur = 4
          ctx.fillRect(wx2, wy2, w.ww, w.wh); ctx.shadowBlur = 0
        })
        // Antenna light on tall buildings
        if (b.h > H * 0.2) {
          const al = Math.sin(frame * 0.05 + b.x * 0.01) > 0 ? 0.9 : 0.1
          ctx.beginPath(); ctx.arc(b.x + b.w/2 + cityPX, bTop - 4, 2, 0, Math.PI*2)
          ctx.fillStyle = `rgba(255,60,60,${al})`; ctx.fill()
        }
      })

      // City reflection (inverted, blurred, fading)
      ctx.save()
      ctx.globalAlpha = 0.06
      ctx.transform(1, 0, 0, -0.3, 0, H + H * 0.01)
      buildings.forEach(b => {
        const bTop = H - b.h
        ctx.fillStyle = '#0a1830'; ctx.fillRect(b.x + cityPX, bTop, b.w, b.h)
      })
      ctx.restore()

      // Ground fog
      const fog = ctx.createLinearGradient(0, cityY - 20, 0, H)
      fog.addColorStop(0, 'rgba(0,8,20,0)')
      fog.addColorStop(0.4, 'rgba(0,5,15,0.5)')
      fog.addColorStop(1, 'rgba(0,2,10,0.95)')
      ctx.fillStyle = fog; ctx.fillRect(0, cityY - 20, W, H - cityY + 20)

      // ── VIGNETTE ───────────────────────────────────────────────
      const vig = ctx.createRadialGradient(W/2, H/2, W*0.25, W/2, H/2, W*0.82)
      vig.addColorStop(0, 'rgba(0,0,0,0)')
      vig.addColorStop(1, 'rgba(0,0,8,0.72)')
      ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H)
    }

    loop()
    return () => {
      cancelAnimationFrame(raf.id)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'fixed', inset: 0, zIndex: -1,
      width: '100vw', height: '100vh', display: 'block',
    }} />
  )
}
