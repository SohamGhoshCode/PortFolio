export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  }
  return (
    <nav>
      <a href="#hero" className="nav-logo" onClick={e=>{e.preventDefault();scrollTo('hero')}}>SG_DEV</a>
      <ul className="nav-links">
        {[['hero','Home'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['contact','Contact']].map(([id,label])=>(
          <li key={id}><a href={`#${id}`} onClick={e=>{e.preventDefault();scrollTo(id)}}>{label}</a></li>
        ))}
      </ul>
      <div className="nav-dot"><div className="ndot"/>Open to work</div>
    </nav>
  )
}
