import { useReveal } from '../../hooks/useReveal'

export default function Experience() {
  const ref = useReveal()
  const bullets = [
    {color:'var(--cyan)',bg:'rgba(0,212,255,.06)',border:'rgba(0,212,255,.22)',text:'Java OOP, exception handling and modular application design.'},
    {color:'var(--purple)',bg:'rgba(157,78,221,.06)',border:'rgba(157,78,221,.22)',text:'Desktop apps with Swing/AWT and event-driven programming.'},
    {color:'var(--pink)',bg:'rgba(247,37,133,.06)',border:'rgba(247,37,133,.22)',text:'CRUD via JDBC + MySQL; client-server via socket programming.'},
    {color:'var(--green)',bg:'rgba(6,255,165,.06)',border:'rgba(6,255,165,.22)',text:'Multithreading and File I/O for concurrent data processing.'},
  ]
  const chips = [
    {label:'Java',bg:'rgba(0,212,255,.12)',border:'rgba(0,212,255,.38)',color:'var(--cyan)'},
    {label:'Swing/AWT',bg:'rgba(157,78,221,.12)',border:'rgba(157,78,221,.38)',color:'var(--purple)'},
    {label:'JDBC',bg:'rgba(247,37,133,.12)',border:'rgba(247,37,133,.38)',color:'var(--pink)'},
    {label:'MySQL',bg:'rgba(6,255,165,.12)',border:'rgba(6,255,165,.38)',color:'var(--green)'},
    {label:'Sockets',bg:'rgba(255,214,10,.12)',border:'rgba(255,214,10,.38)',color:'var(--yellow)'},
  ]
  return (
    <div className="sw" id="experience" ref={ref}>
      <div className="slabel">Experience</div>
      <h2 className="stitle rev"><span className="ac">Training</span></h2>
      <div className="training-card rev">
        <div className="tc-corner tl"/><div className="tc-corner tr"/><div className="tc-corner bl"/><div className="tc-corner br"/>
        <div className="train-badge">TRAINING COMPLETED</div>
        <div style={{display:'flex',flexWrap:'wrap',justifyContent:'space-between',alignItems:'flex-start',gap:'1rem',marginBottom:'1.4rem'}}>
          <div>
            <div style={{fontFamily:'Share Tech Mono,monospace',fontSize:'.7rem',color:'var(--cyan)',letterSpacing:'.15em',marginBottom:'.35rem',textShadow:'0 0 10px rgba(0,212,255,.4)'}}>
              JUN '25 — JUL '25
            </div>
            <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.05rem',fontWeight:700,marginBottom:'.5rem',color:'#e8eaf6'}}>
              Summer Training — Java Application Development
            </div>
            <a 
              href="https://drive.google.com/file/d/1Hz8AkQmDkAdsKi20MbuWhn59OWxUEAYf/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                position:'relative',zIndex:10,pointerEvents:'auto',
                fontSize:'.72rem',color:'var(--purple)',fontWeight:700,
                textDecoration:'none',
                display:'inline-flex',alignItems:'center',gap:'.4rem',
                padding:'.38rem 1rem',borderRadius:'8px',
                background:'rgba(157,78,221,.10)',
                border:'1px solid rgba(157,78,221,.42)',
                boxShadow:'0 0 18px rgba(157,78,221,.25),inset 0 0 12px rgba(157,78,221,.05)',
                letterSpacing:'.06em',
                transition:'background .25s,box-shadow .25s,transform .25s',
              }}
              onMouseEnter={e=>{
                const el=e.currentTarget as HTMLAnchorElement
                el.style.background='rgba(157,78,221,.22)'
                el.style.boxShadow='0 0 32px rgba(157,78,221,.55),0 4px 16px rgba(157,78,221,.3)'
                el.style.transform='translateY(-2px) scale(1.04)'
              }}
              onMouseLeave={e=>{
                const el=e.currentTarget as HTMLAnchorElement
                el.style.background='rgba(157,78,221,.10)'
                el.style.boxShadow='0 0 18px rgba(157,78,221,.25),inset 0 0 12px rgba(157,78,221,.05)'
                el.style.transform=''
              }}
            >
              🏅 Certificate Awarded
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7zm-2 16H5V5h7V3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7z"/></svg>
            </a>
          </div>
          <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap',alignSelf:'flex-start'}}>
            {chips.map(c=>(
              <span key={c.label} style={{
                padding:'.3rem .75rem',borderRadius:'6px',
                background:c.bg,
                border:`1px solid ${c.border}`,
                fontFamily:'Share Tech Mono,monospace',
                fontSize:'.63rem',
                color:c.color,
                fontWeight:700,
                letterSpacing:'.06em',
                boxShadow:`0 0 8px ${c.border.replace('.38','0.2')}`,
              }}>{c.label}</span>
            ))}
          </div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'.7rem'}}>
          {bullets.map((b,i)=>(
            <div key={i} style={{
              display:'flex',alignItems:'flex-start',gap:'.65rem',
              padding:'.85rem 1rem',
              background:b.bg,
              border:`1px solid ${b.border}`,
              borderRadius:'10px',
              boxShadow:`0 4px 18px rgba(0,0,0,.28), 0 0 14px ${b.border.replace('.22','0.12')}`,
              transition:'transform .2s',
            }}>
              <span style={{color:b.color,fontSize:'1rem',marginTop:'.02rem',textShadow:`0 0 8px ${b.color}`}}>▸</span>
              <span style={{fontSize:'.83rem',color:'#8890b8',lineHeight:1.6}}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
