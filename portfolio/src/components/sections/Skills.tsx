import { useReveal } from '../../hooks/useReveal'

export default function Skills() {
  const ref = useReveal()
  return (
    <div className="sw" id="skills" ref={ref}>
      <div className="slabel">Tech Arsenal</div>
      <h2 className="stitle rev">My <span className="ac">Skills</span> &amp; Stack</h2>
      <div className="sg">
        <div className="sc rev">
          <div className="sc-icon">⚡</div>
          <div className="sc-t">Languages</div>
          <div className="tags">
            {['C','C++','JavaScript ES6+','Java','Python','PHP','HTML5','CSS3'].map(t=><span key={t} className="tag">{t}</span>)}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.1s'}}>
          <div className="sc-icon">🚀</div>
          <div className="sc-t">Frameworks</div>
          <div className="tags">
            {['React.js','Next.js','Node.js','Express.js','Tailwind CSS','Bootstrap'].map(t=><span key={t} className="tag">{t}</span>)}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.2s'}}>
          <div className="sc-icon">🛠️</div>
          <div className="sc-t">Tools &amp; Platforms</div>
          <div className="tags">
            {['MySQL','MongoDB','Git/GitHub','Postman','Figma','Netlify','Cloudinary','REST API'].map(t=><span key={t} className="tag">{t}</span>)}
          </div>
        </div>
        <div className="sc rev" style={{transitionDelay:'.3s'}}>
          <div className="sc-icon">🧠</div>
          <div className="sc-t">Soft Skills</div>
          <div className="tags">
            {['Problem-Solving','Team Player','Project Management','Adaptability'].map(t=><span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  )
}
