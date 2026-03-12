import { useReveal } from '../../hooks/useReveal'

const certs = [
  {icon:'☁️',name:'Cloud Computing',issuer:'NPTEL · NOV \'25',link:'https://drive.google.com/file/d/1NCCslyZkyP5H0CjyblClAWhp6qU6sTaH/view'},
  {icon:'🤖',name:'ChatGPT-4 Prompt Engineering & LLMs',issuer:'AUG \'25',link:'https://drive.google.com/file/d/1C8D-Dc44tPSLMpm8qGn881XEqCoy9ClS/view'},
  {icon:'🧠',name:'Generative AI Fundamentals',issuer:'GOOGLE · 2025',link:'https://drive.google.com/file/d/1FoJG6iGPhf1S1kGMNtgnWIljHgeTpVmo/view'},
  {icon:'🌐',name:'Bits and Bytes of Computer Networking',issuer:'GOOGLE (COURSERA) · SEP \'24',link:'https://drive.google.com/file/d/1e7eubVMbHY92DUDVVK-BhN6YRClJy6No/view'},
  {icon:'🎨',name:'Responsive Web Design',issuer:'FREECODECAMP · NOV \'23',link:'https://drive.google.com/file/d/1YESnkPq_iFh4a5zlMAZMQealVKlxvltS/view'},
  {icon:'🏆',name:'Code-A-Haunt 2.0 — Rank 6th',issuer:'LPU · JAN \'24',link:'https://drive.google.com/file/d/1SHXh5d2pl-M1E2Hh6hfDNtA-mbFAUeOE/view'},
]

export default function Certifications() {
  const ref = useReveal()
  return (
    <div className="sw" ref={ref}>
      <div className="slabel">Credentials</div>
      <h2 className="stitle rev"><span className="ac">Certifications</span> &amp; Badges</h2>
      <div className="cg">
        {certs.map((c,i)=>(
          <div key={i} className="cc rev" style={{transitionDelay:`${i*.08}s`}}>
            <a href={c.link} target="_blank" className="cc-link">
              <div className="ci">{c.icon}</div>
              <div style={{flex:1}}><div className="cn">{c.name}</div><div className="cis">{c.issuer}</div></div>
              <span className="cc-view">VIEW ↗</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
