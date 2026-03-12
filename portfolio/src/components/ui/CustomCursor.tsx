import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mx = useRef(0); const my = useRef(0)
  const rx = useRef(0); const ry = useRef(0)
  const TRAIL = 10

  useEffect(() => {
    // Comet trail
    const trails: HTMLDivElement[] = []
    const trailPos = Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 }))
    for (let i = 0; i < TRAIL; i++) {
      const d = document.createElement('div')
      const size = Math.max(1, 7 - i * 0.65)
      const opacity = Math.max(0.04, 0.55 - i * 0.052)
      const hue = 185 + i * 8
      d.style.cssText = `
        position:fixed;width:${size}px;height:${size}px;border-radius:50%;
        pointer-events:none;z-index:99996;transform:translate(-50%,-50%);
        background:hsl(${hue},100%,72%);opacity:${opacity};mix-blend-mode:screen;
        box-shadow:0 0 ${3+i}px hsl(${hue},100%,70%);
      `
      document.body.appendChild(d)
      trails.push(d)
    }

    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX; my.current = e.clientY
      if (dotRef.current) { dotRef.current.style.left=e.clientX+'px'; dotRef.current.style.top=e.clientY+'px' }
    }
    window.addEventListener('mousemove', onMove)

    let raf: number
    const animate = () => {
      rx.current += (mx.current - rx.current) * 0.1
      ry.current += (my.current - ry.current) * 0.1
      if (ringRef.current) { ringRef.current.style.left=rx.current+'px'; ringRef.current.style.top=ry.current+'px' }
      // cascade trail
      trailPos[0] = { x: mx.current, y: my.current }
      for (let i = 1; i < TRAIL; i++) {
        trailPos[i] = {
          x: trailPos[i].x + (trailPos[i-1].x - trailPos[i].x) * 0.3,
          y: trailPos[i].y + (trailPos[i-1].y - trailPos[i].y) * 0.3,
        }
        if (trails[i]) { trails[i].style.left=trailPos[i].x+'px'; trails[i].style.top=trailPos[i].y+'px' }
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => {
      if (dotRef.current) { dotRef.current.style.width='20px'; dotRef.current.style.height='20px'; dotRef.current.style.background='var(--purple)'; dotRef.current.style.boxShadow='0 0 22px var(--purple),0 0 50px rgba(157,78,221,0.6)' }
      if (ringRef.current) { ringRef.current.style.width='68px'; ringRef.current.style.height='68px'; ringRef.current.style.borderColor='rgba(157,78,221,0.7)' }
      trails.forEach((t,i) => { t.style.background=`hsl(${280+i*5},90%,68%)` })
    }
    const onLeave = () => {
      if (dotRef.current) { dotRef.current.style.width='8px'; dotRef.current.style.height='8px'; dotRef.current.style.background='var(--cyan)'; dotRef.current.style.boxShadow='0 0 16px var(--cyan),0 0 35px var(--cyan)' }
      if (ringRef.current) { ringRef.current.style.width='42px'; ringRef.current.style.height='42px'; ringRef.current.style.borderColor='rgba(0,212,255,0.5)' }
      trails.forEach((t,i) => { const h=185+i*8; t.style.background=`hsl(${h},100%,72%)` })
    }

    const els = document.querySelectorAll('a,button,.tag,.pc,.sc,.ac2,.ec,.cc,.cstat,.soc,.btn,.ct-link')
    els.forEach(el => { el.addEventListener('mouseenter',onEnter); el.addEventListener('mouseleave',onLeave) })
    return () => {
      window.removeEventListener('mousemove',onMove)
      cancelAnimationFrame(raf)
      trails.forEach(t=>t.remove())
      els.forEach(el => { el.removeEventListener('mouseenter',onEnter); el.removeEventListener('mouseleave',onLeave) })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
