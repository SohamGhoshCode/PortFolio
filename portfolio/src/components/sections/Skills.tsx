import { useEffect, useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'

export default function Skills() {
  const ref = useReveal()
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.sc') ?? []
    cards.forEach(card => {
      card.addEventListener('mousemove', (e: Event) => {
        const me = e as MouseEvent
        const r = (card as HTMLElement).getBoundingClientRect()
        const cx = (me.clientX - r.left) / r.width
        const cy = (me.clientY - r.top) / r.height
        ;(card as HTMLElement).style.setProperty('--mx', cx * 100 + '%')
        ;(card as HTMLElement).style.setProperty('--my', cy * 100 + '%')
        const dx = cx - 0.5, dy = cy - 0.5
        ;(card as HTMLElement).style.transform =
          `perspective(700px) rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg) scale(1.03)`
      })
      card.addEventListener('mouseleave', () => {
        ;(card as HTMLElement).style.transform = ''
        ;(card as HTMLElement).style.transition = 'transform .5s cubic-bezier(.23,1,.32,1), border-color .3s, box-shadow .3s'
      })
      card.addEventListener('mouseenter', () => {
        ;(card as HTMLElement).style.transition = 'transform .08s linear, border-color .3s, box-shadow .3s'
      })
    })
  }, [])

  return (
    <div className="sw" id="skills" ref={ref}>
      <div className="slabel">Tech Arsenal</div>
      <h2 className="stitle rev">My <span className="ac">Skills</span> &amp; Stack</h2>
      <div className="sg" ref={gridRef}>
        <div className="sc rev">
          <div className="sc-icon">⚡</div>
          <div className="sc-t">Languages</div>
          <div className="tags">
            {['C','C++','JavaScript ES6+','Java','Python','PHP','HTML5','CSS3'].map(t=>(
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.1s'}}>
          <div className="sc-icon">🚀</div>
          <div className="sc-t">Frameworks</div>
          <div className="tags">
            {['React.js','Next.js','Node.js','Express.js','Tailwind CSS','Bootstrap'].map(t=>(
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.2s'}}>
          <div className="sc-icon">🛠️</div>
          <div className="sc-t">Tools &amp; Platforms</div>
          <div className="tags">
            {['MySQL','MongoDB','Git/GitHub','Postman','Figma','Netlify','Cloudinary','REST API'].map(t=>(
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.3s'}}>
          <div className="sc-icon">🧠</div>
          <div className="sc-t">Soft Skills</div>
          <div className="tags">
            {['Problem-Solving','Team Player','Project Management','Adaptability'].map(t=>(
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
