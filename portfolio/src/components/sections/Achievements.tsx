import { useReveal } from '../../hooks/useReveal'

const achievements = [
  {icon:'🥷',title:'Ninja Dominator — Code360',desc:"Secured Ninja Dominator league on Code360 by Coding Ninjas (Feb '26) — 100+ moderate/hard problems."},
  {icon:'💻',title:'400+ Problems Solved',desc:'Solved 400+ problems across LeetCode and multiple platforms since Jan \'26 with strong problem-solving skills.'},
  {icon:'🏆',title:'Rank 6th — Code-A-Haunt 2.0',desc:"6th out of 2000+ state-level participants for innovative problem-solving (Jan '24)."},
]

export default function Achievements() {
  const ref = useReveal()
  return (
    <div className="sw" id="achievements" ref={ref}>
      <div className="slabel">Recognition</div>
      <h2 className="stitle rev"><span className="ac">Achievements</span> &amp; Awards</h2>
      <div className="ag">
        {achievements.map((a,i)=>(
          <div key={i} className="ac2 rev" style={{transitionDelay:`${i*.1}s`}}>
            <div className="ai">{a.icon}</div>
            <div><div className="at">{a.title}</div><div className="ad">{a.desc}</div></div>
          </div>
        ))}
      </div>
    </div>
  )
}
