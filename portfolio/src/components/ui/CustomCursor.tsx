import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const r2x = useRef(0)
  const r2y = useRef(0)
  const mx = useRef(0)
  const my = useRef(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)

    let raf: number
    const animate = () => {
      r2x.current += (mx.current - r2x.current) * 0.12
      r2y.current += (my.current - r2y.current) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = r2x.current + 'px'
        ringRef.current.style.top = r2y.current + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => {
      if (dotRef.current) { dotRef.current.style.width = '20px'; dotRef.current.style.height = '20px'; dotRef.current.style.background = 'var(--purple)' }
      if (ringRef.current) { ringRef.current.style.width = '65px'; ringRef.current.style.height = '65px'; ringRef.current.style.borderColor = 'var(--purple)' }
    }
    const onLeave = () => {
      if (dotRef.current) { dotRef.current.style.width = '12px'; dotRef.current.style.height = '12px'; dotRef.current.style.background = 'var(--cyan)' }
      if (ringRef.current) { ringRef.current.style.width = '40px'; ringRef.current.style.height = '40px'; ringRef.current.style.borderColor = 'var(--cyan)' }
    }

    const interactables = document.querySelectorAll('a,button,.tag,.pc,.sc,.ac2,.ec,.cc')
    interactables.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      interactables.forEach(el => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave) })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
