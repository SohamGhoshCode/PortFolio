import { useEffect, useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'

export default function Projects() {
  const ref = useReveal()
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.pc') ?? []
    cards.forEach(card => {
      card.addEventListener('mousemove', (e: Event) => {
        const me = e as MouseEvent
        const r = (card as HTMLElement).getBoundingClientRect()
        ;(card as HTMLElement).style.setProperty('--px', ((me.clientX-r.left)/r.width*100)+'%')
        ;(card as HTMLElement).style.setProperty('--py', ((me.clientY-r.top)/r.height*100)+'%')
      })
      card.addEventListener('mousemove', (e: Event) => {
        const me = e as MouseEvent
        const r = (card as HTMLElement).getBoundingClientRect()
        const cx = (me.clientX-r.left)/r.width-.5, cy = (me.clientY-r.top)/r.height-.5
        ;(card as HTMLElement).style.transform = `perspective(900px) rotateY(${cx*10}deg) rotateX(${-cy*10}deg) translateY(-5px)`
      })
      card.addEventListener('mouseleave', () => {
        ;(card as HTMLElement).style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)'
        ;(card as HTMLElement).style.transition = 'transform .5s cubic-bezier(.23,1,.32,1)'
      })
      card.addEventListener('mouseenter', () => { (card as HTMLElement).style.transition = 'transform .08s linear' })
    })
  }, [])

  return (
    <div className="sw" id="projects" ref={ref}>
      <div className="slabel">Portfolio</div>
      <h2 className="stitle rev">Featured <span className="ac">Projects</span></h2>
      <div className="pg" ref={gridRef}>
        <div className="pc feat rev">
          <div className="pc-h"><div className="pc-num">// 01</div><div className="pc-badge">SINCE FEB '26</div></div>
          <div className="pc-title"><a href="https://github.com/SohamGhoshCode/ASAP" target="_blank">ASAP! — AI Website Generator ↗</a></div>
          <div className="pc-desc">AI-powered generator producing complete, production-ready websites with one click. Inline editing, Clerk auth, Drizzle ORM + Neon storage, ImageKit media.</div>
          <div className="pc-tech">{['Next.js','React','TypeScript','Tailwind','Clerk','Drizzle ORM','Neon','ImageKit'].map(t=><span key={t} className="tb">{t}</span>)}</div>
        </div>
        <div className="pc feat rev" style={{transitionDelay:'.1s'}}>
          <div className="pc-h"><div className="pc-num">// 02</div><div className="pc-badge" style={{background:'rgba(6,255,165,.12)',borderColor:'rgba(6,255,165,.4)',color:'var(--green)'}}>✅ COMPLETED</div></div>
          <div className="pc-title"><a href="https://trendiio.vercel.app/profile" target="_blank">Trendiio — Social Media Platform ↗</a></div>
          <div className="pc-desc">Production-grade social platform — real-time chat, feeds, follow/unfollow, stories, advanced search. Inngest background jobs, WebSocket, CDN via ImageKit.</div>
          <div className="pc-tech">{['MongoDB','Express.js','React.js','Node.js','Clerk','Inngest','ImageKit','WebSockets'].map(t=><span key={t} className="tb">{t}</span>)}</div>
        </div>
        <div className="pc rev" style={{transitionDelay:'.2s'}}>
          <div className="pc-h"><div className="pc-num">// 03</div><div className="pc-badge" style={{background:'rgba(6,255,165,.12)',borderColor:'rgba(6,255,165,.4)',color:'var(--green)'}}>✅ COMPLETED</div></div>
          <div className="pc-title"><a href="https://github.com/SohamGhoshCode/Vid_Flow" target="_blank">VidFlow — Video Streaming Backend ↗</a></div>
          <div className="pc-desc">Full video streaming backend with JWT auth, Cloudinary uploads, likes/comments/subscriptions, and RBAC + rate limiting middleware.</div>
          <div className="pc-tech">{['Node.js','Express.js','MongoDB','Mongoose','JWT','bcrypt','Cloudinary'].map(t=><span key={t} className="tb">{t}</span>)}</div>
        </div>
      </div>
    </div>
  )
}
