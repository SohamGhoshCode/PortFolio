import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailsRef = useRef<HTMLDivElement[]>([])
  const r2x = useRef(0); const r2y = useRef(0)
  const mx  = useRef(0); const my  = useRef(0)
  const TRAIL = 8

  useEffect(() => {
    // Create trail dots
    const trails: HTMLDivElement[] = []
    for (let i = 0; i < TRAIL; i++) {
      const d = document.createElement('div')
      const size = 6 - i * 0.6
      const opacity = 0.5 - i * 0.055
      d.style.cssText = `
        position:fixed; width:${size}px; height:${size}px;
        border-radius:50%; pointer-events:none; z-index:99997;
        transform:translate(-50%,-50%);
        background:var(--cyan); mix-blend-mode:screen;
        opacity:${opacity}; transition:none;
        box-shadow: 0 0 ${4+i}px rgba(0,212,255,${opacity});
      `
      document.body.appendChild(d)
      trails.push(d)
    }
    trailsRef.current = trails

    const trailPos: {x:number,y:number}[] = Array(TRAIL).fill({x:0,y:0}).map(()=>({x:0,y:0}))

    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX; my.current = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top  = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)

    let raf: number
    const animate = () => {
      // Smooth ring follow
      r2x.current += (mx.current - r2x.current) * 0.1
      r2y.current += (my.current - r2y.current) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = r2x.current + 'px'
        ringRef.current.style.top  = r2y.current + 'px'
      }

      // Trail with cascading follow
      trailPos[0] = { x: mx.current, y: my.current }
      for (let i = 1; i < TRAIL; i++) {
        trailPos[i] = {
          x: trailPos[i].x + (trailPos[i-1].x - trailPos[i].x) * 0.35,
          y: trailPos[i].y + (trailPos[i-1].y - trailPos[i].y) * 0.35,
        }
        if (trails[i]) {
          trails[i].style.left = trailPos[i].x + 'px'
          trails[i].style.top  = trailPos[i].y + 'px'
        }
      }

      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => {
      if (dotRef.current) {
        dotRef.current.style.width = '22px'
        dotRef.current.style.height = '22px'
        dotRef.current.style.background = 'var(--purple)'
        dotRef.current.style.boxShadow = '0 0 20px var(--purple), 0 0 45px rgba(157,78,221,0.5)'
      }
      if (ringRef.current) {
        ringRef.current.style.width = '70px'
        ringRef.current.style.height = '70px'
        ringRef.current.style.borderColor = 'rgba(157,78,221,0.7)'
      }
      trails.forEach(t => { t.style.background = 'var(--purple)' })
    }
    const onLeave = () => {
      if (dotRef.current) {
        dotRef.current.style.width = '10px'
        dotRef.current.style.height = '10px'
        dotRef.current.style.background = 'var(--cyan)'
        dotRef.current.style.boxShadow = '0 0 14px var(--cyan), 0 0 30px var(--cyan)'
      }
      if (ringRef.current) {
        ringRef.current.style.width = '44px'
        ringRef.current.style.height = '44px'
        ringRef.current.style.borderColor = 'rgba(0,212,255,0.6)'
      }
      trails.forEach(t => { t.style.background = 'var(--cyan)' })
    }

    const interactables = document.querySelectorAll('a,button,.tag,.pc,.sc,.ac2,.ec,.cc,.cstat,.soc,.btn')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      trails.forEach(t => t.remove())
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
