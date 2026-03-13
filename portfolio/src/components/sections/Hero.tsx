import { useEffect, useRef, useState } from 'react'

const roles = ['Full Stack Developer','MERN Stack Engineer','React & Next.js Dev','Backend Architect','Problem Solver 🧠']

function useTypewriter(words: string[]) {
  const [displayed, setDisplayed] = useState('')
  const [idx, setIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[idx]
    let timeout: ReturnType<typeof setTimeout>
    if (!deleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 95)
      } else {
        timeout = setTimeout(() => setDeleting(true), 2200)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 50)
      } else {
        setDeleting(false)
        setIdx((idx + 1) % words.length)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, idx, words])
  return displayed
}

function useCounter(target: number, active: boolean) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let c = 0
    const iv = setInterval(() => {
      c = Math.min(c + Math.ceil(target / 50), target)
      setVal(c)
      if (c >= target) clearInterval(iv)
    }, 25)
    return () => clearInterval(iv)
  }, [active, target])
  return val
}

export default function Hero() {
  const role = useTypewriter(roles)
  const robotRef = useRef<HTMLDivElement>(null)
  const photoInnerRef = useRef<HTMLDivElement>(null)
  const rfRef = useRef(0)
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)
  const count400 = useCounter(400, statsVisible)

  // Particles
  const particlesRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ph = particlesRef.current
    if (!ph) return
    const colors = ['#00d4ff','#9d4edd','#f72585','#06ffa5','#ffd60a']
    colors.forEach(col => {
      for (let i = 0; i < 6; i++) {
        const d = document.createElement('div')
        d.className = 'hp-dot'
        const s = Math.random() * 3 + 1
        d.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;top:${Math.random()*100}%;background:${col};opacity:${Math.random()*.3+.07};animation:fpA ${4+Math.random()*7}s ${Math.random()*5}s ease-in-out infinite;position:absolute;border-radius:50%;`
        ph.appendChild(d)
      }
    })
  }, [])

  // Stats observer
  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { setStatsVisible(true); io.disconnect() }
    }, {threshold:.5})
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Robot animation + eye tracking
  useEffect(() => {
    let raf: number
    const animate = () => {
      rfRef.current += 0.016
      if (robotRef.current) robotRef.current.style.transform = `translateY(${Math.sin(rfRef.current)*12}px)`
      const ccore = document.getElementById('ccore')
      if (ccore) ccore.setAttribute('opacity', (0.08+0.16*Math.sin(rfRef.current*2.4)).toString())
      document.querySelectorAll('#mth rect').forEach((b, i) => {
        const h = 4 + Math.abs(Math.sin(rfRef.current*4.5 + i*.65)) * 9
        b.setAttribute('height', h.toString())
        b.setAttribute('y', (128-h+5).toString())
      })
      raf = requestAnimationFrame(animate)
    }
    animate()

    const EL = {cx:100,cy:90}, ER = {cx:160,cy:90}, MAX = 8
    const moveEye = (iris:string,pupil:string,center:string,shine:string,bx:number,by:number,ox:number,oy:number) => {
      [iris,pupil,center].forEach(id => {
        const el = document.getElementById(id)
        if(el){el.setAttribute('cx',(bx+ox).toString());el.setAttribute('cy',(by+oy).toString())}
      })
      const s = document.getElementById(shine)
      if(s){s.setAttribute('cx',(bx+ox+2).toString());s.setAttribute('cy',(by+oy-2.5).toString())}
    }
    const trackEyes = (mX:number, mY:number) => {
      const wrap = robotRef.current
      if (!wrap) return
      const rect = wrap.getBoundingClientRect()
      const cx3 = rect.left+rect.width/2, cy3 = rect.top+rect.height*.35
      const dx = mX-cx3, dy = mY-cy3, dist = Math.sqrt(dx*dx+dy*dy)||1
      const fac = Math.min(dist/500,1)
      const nx = dx/dist, ny = dy/dist
      const ox = nx*MAX*fac, oy = ny*MAX*fac
      moveEye('eli','elp','elc','els',EL.cx,EL.cy,ox,oy)
      moveEye('eri','erp','erc','ers',ER.cx,ER.cy,ox,oy)
      const r2=Math.round(157*fac),g2=Math.round(212*(1-fac*.4))
      const elp=document.getElementById('elp'); const erp=document.getElementById('erp')
      if(elp)elp.setAttribute('fill',`rgb(${r2},${g2},255)`)
      if(erp)erp.setAttribute('fill',`rgb(${r2},${g2},255)`)
      const head=document.getElementById('rhead')
      if(head){head.style.transform=`rotate(${nx*4}deg)`;head.style.transformOrigin='130px 90px';head.style.transition='transform 0.22s ease'}
      const ant=document.getElementById('antdot')
      if(ant)ant.setAttribute('fill',`rgb(${r2},${g2},255)`)
    }
    const onMove = (e:MouseEvent) => trackEyes(e.clientX, e.clientY)
    document.addEventListener('mousemove', onMove)

    return () => { cancelAnimationFrame(raf); document.removeEventListener('mousemove', onMove) }
  }, [])

  // Photo 3D tilt
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const inner = photoInnerRef.current
      if (!inner) return
      const rect = inner.parentElement!.getBoundingClientRect()
      const cx = (rect.left+rect.right)/2, cy = (rect.top+rect.bottom)/2
      const dx = (e.clientX-cx)/window.innerWidth*2, dy = (e.clientY-cy)/window.innerHeight*2
      const dist = Math.sqrt(dx*dx+dy*dy)
      if (dist < 2.5) {
        inner.style.transform = `perspective(700px) rotateY(${dx*16}deg) rotateX(${-dy*16}deg) scale(1.04)`
      } else {
        inner.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)'
      }
    }
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero" style={{position:'relative',zIndex:2,minHeight:'100vh',display:'flex',alignItems:'center',padding:'7rem 4rem 4rem'}}>
      <div ref={particlesRef} style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden',zIndex:1}} />
      <div className="hero-inner" style={{position:'relative',zIndex:2}}>
        {/* LEFT */}
        <div>
          <div className="htag">// <em>HELLO WORLD</em> — Full Stack Developer</div>
          <h1 className="hname reveal">SOHAM<br/><span className="grad">GHOSH</span></h1>
          <div className="hrole reveal delay-1">{role}<span className="hrole-cursor">|</span></div>
          <p className="hdesc reveal delay-2">CS undergrad at LPU building high-performance platforms — real-time social apps, AI generators &amp; scalable backends. Turning ideas into production-grade systems.</p>

          <div className="hstats" ref={statsRef}>
            <div className="hst"><div className="hst-n">{count400}+</div><div className="hst-l">Problems Solved</div></div>
            <div className="hst"><div className="hst-n">3</div><div className="hst-l">Major Projects</div></div>
            <div className="hst"><div className="hst-n">7.85</div><div className="hst-l">CGPA at LPU</div></div>
            <div className="hst"><div className="hst-n">6<sup>th</sup></div><div className="hst-l">Code-A-Haunt</div></div>
          </div>

          <div className="hbtns">
            <a href="#projects" className="btn btn-outline hero-cta" onClick={e=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>View Projects</a>
            <a href="#contact" className="btn btn-grad hero-cta" onClick={e=>{e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}>Hire Me</a>
          </div>

          <div className="hbtns resume-btns">
            <a
              href="/resume.pdf"
              download="Soham_Ghosh_Resume.pdf"
              className="btn btn-resume-download hero-cta"
              title="Download Resume"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{marginRight:'7px',verticalAlign:'middle'}}>
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z"/>
              </svg>
              Download Resume
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume-view hero-cta"
              title="View Resume"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{marginRight:'7px',verticalAlign:'middle'}}>
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              View Resume
            </a>
          </div>

          <div className="socials">
            <a href="https://github.com/SohamGhoshCode" target="_blank" className="soc" title="GitHub">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/soham-ghosh-a937442a2/" target="_blank" className="soc" title="LinkedIn">
              <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://leetcode.com/u/2004sohamghosh/" target="_blank" className="soc" title="LeetCode">
              <svg viewBox="0 0 24 24"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>
            </a>
            <a href="https://www.naukri.com/code360/profile/80f39e28-293d-4a9c-aa13-34084c5a1dba" target="_blank" className="soc" title="Coding Ninjas">
              {/* Coding Ninjas — flame/CN icon */}
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.77 9.16c.07-.35.27-.65.53-.87L9.4 5.42C10.22 4.7 11.1 4 12 4s1.78.7 2.6 1.42l3.1 2.87c.26.22.46.52.53.87l.77 4.09c.08.43-.04.87-.32 1.2l-2.63 3.1c-.55.65-1.35 1.03-2.19 1.03h-3.72c-.84 0-1.64-.38-2.19-1.03L5.32 14.45c-.28-.33-.4-.77-.32-1.2l.77-4.09zM12 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-2.5 5.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5zm5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5z"/>
              </svg>
            </a>
            <a href="https://www.geeksforgeeks.org/user/2004sohabjxx/" target="_blank" className="soc" title="GeeksForGeeks">
              {/* GeeksForGeeks official double-G logo */}
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.45 14.315c-.143.28-.334.53-.565.745a3.69 3.69 0 0 1-1.104.695 4.51 4.51 0 0 1-1.699.33 4.44 4.44 0 0 1-1.33-.195 5.4 5.4 0 0 1-.96-.49l-.016-.01c.313-.5.546-1.084.697-1.704A4.8 4.8 0 0 0 16.73 12a5.71 5.71 0 0 0-.527-2.41 5.9 5.9 0 0 0-1.46-1.884A6.77 6.77 0 0 0 12 6.545a6.77 6.77 0 0 0-2.743.161 5.9 5.9 0 0 0-2.2 1.534A5.71 5.71 0 0 0 5.53 12a4.8 4.8 0 0 0 .257 1.59c.151.62.384 1.204.697 1.704l-.016.01a5.4 5.4 0 0 1-.96.49 4.44 4.44 0 0 1-1.33.195 4.51 4.51 0 0 1-1.699-.33 3.69 3.69 0 0 1-1.104-.695 3.39 3.39 0 0 1-.565-.745A3.34 3.34 0 0 1 .585 13c0-.44.09-.875.262-1.285a4.62 4.62 0 0 1 1.586-1.944l.028-.022a2.1 2.1 0 0 1-.169-.817c0-.29.055-.574.163-.84a2.19 2.19 0 0 1 .464-.717 2.17 2.17 0 0 1 .705-.48A2.2 2.2 0 0 1 4.465 6.73c.52 0 1.02.17 1.424.48l.022.017A7.54 7.54 0 0 1 12 5.65a7.54 7.54 0 0 1 6.09 1.577l.021-.017a2.29 2.29 0 0 1 1.424-.48 2.2 2.2 0 0 1 .843.162c.265.11.504.273.704.48.2.207.356.453.464.717.108.266.163.55.163.84 0 .29-.057.573-.169.816l.028.023a4.62 4.62 0 0 1 1.587 1.944c.171.41.261.845.261 1.285a3.34 3.34 0 0 1-.225 1.315zM10.5 11H8.75v1.25H10.5v1.25h-3V9.5h3V11zm5.25 0H14v1.25h1.75v1.25h-3V9.5h3V11z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/ig_soham_swim/" target="_blank" className="soc" title="Instagram">
              <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="tel:+917047027098" className="soc" title="Phone">
              <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          {/* Photo */}
          <div className="photo-frame">
            <div className="photo-ring" style={{inset:'-18px',animationDelay:'0s'}}/>
            <div className="photo-ring" style={{inset:'-34px',animationDelay:'1s',borderColor:'rgba(157,78,221,.15)'}}/>
            <div className="photo-ring" style={{inset:'-52px',animationDelay:'2s',borderColor:'rgba(247,37,133,.1)'}}/>
            <div className="photo-spin-border"/>
            <div className="photo-spin-gap"/>
            <div className="photo-img-wrap" ref={photoInnerRef} style={{transition:'transform .15s ease'}}>
              <img className="photo-img" src="https://i.ibb.co/hJpsjVXJ/cv.png" alt="Soham Ghosh"
                onLoad={e=>(e.target as HTMLImageElement).style.opacity='1'}
                onError={e=>{(e.target as HTMLImageElement).style.display='none'}}
                style={{opacity:0,transition:'opacity .6s'}}
              />
            </div>
            <div className="photo-scan"/>
          </div>

          {/* Robot */}
          <div id="robot-wrap" ref={robotRef}>
            <svg className="robot-svg" viewBox="0 0 260 330" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="gf1"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                <filter id="gf2"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                <linearGradient id="bdy" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#0c1828"/><stop offset="100%" stopColor="#060e1a"/></linearGradient>
                <linearGradient id="hdy" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#0e1c35"/><stop offset="100%" stopColor="#060e1e"/></linearGradient>
                <radialGradient id="egl" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#00d4ff" stopOpacity="1"/><stop offset="100%" stopColor="#004455" stopOpacity="0"/></radialGradient>
              </defs>
              <rect x="108" y="138" width="44" height="17" rx="5" fill="#0a1422" stroke="#00d4ff" strokeWidth=".7" opacity=".75"/>
              <line x1="118" y1="140" x2="118" y2="153" stroke="#00d4ff" strokeWidth=".5" opacity=".4"/>
              <line x1="130" y1="140" x2="130" y2="153" stroke="#00d4ff" strokeWidth=".5" opacity=".4"/>
              <line x1="142" y1="140" x2="142" y2="153" stroke="#00d4ff" strokeWidth=".5" opacity=".4"/>
              <rect x="58" y="154" width="144" height="120" rx="18" fill="url(#bdy)" stroke="#00d4ff" strokeWidth="1.1" opacity=".85"/>
              <circle cx="130" cy="188" r="26" fill="#030c19" stroke="#00d4ff" strokeWidth="1" opacity=".9"/>
              <circle cx="130" cy="188" r="18" fill="#091a2e" stroke="#00d4ff" strokeWidth=".5" opacity=".7"/>
              <circle id="ccore" cx="130" cy="188" r="11" fill="#00d4ff" opacity=".12" filter="url(#gf2)"/>
              <circle cx="130" cy="188" r="5" fill="#00d4ff" filter="url(#gf2)"/>
              <rect x="72" y="226" width="30" height="5" rx="2.5" fill="#00d4ff" opacity=".1"/>
              <rect x="72" y="226" width="22" height="5" rx="2.5" fill="#00d4ff" opacity=".65"/>
              <rect x="72" y="234" width="30" height="5" rx="2.5" fill="#9d4edd" opacity=".1"/>
              <rect x="72" y="234" width="19" height="5" rx="2.5" fill="#9d4edd" opacity=".6"/>
              <rect x="72" y="242" width="30" height="5" rx="2.5" fill="#f72585" opacity=".1"/>
              <rect x="72" y="242" width="25" height="5" rx="2.5" fill="#f72585" opacity=".6"/>
              <circle cx="152" cy="229" r="4" fill="#06ffa5" opacity=".8" filter="url(#gf1)"/>
              <circle cx="163" cy="229" r="4" fill="#00d4ff" opacity=".6" filter="url(#gf1)"/>
              <circle cx="174" cy="229" r="4" fill="#9d4edd" opacity=".5" filter="url(#gf1)"/>
              <text x="149" y="247" fill="#00d4ff" fontFamily="Share Tech Mono" fontSize="5.5" opacity=".5">ONLINE</text>
              <rect x="88" y="255" width="84" height="12" rx="4" fill="#030c19" stroke="#00d4ff" strokeWidth=".4" opacity=".5"/>
              <rect x="12" y="158" width="44" height="100" rx="13" fill="url(#bdy)" stroke="#00d4ff" strokeWidth="1" opacity=".75"/>
              <circle cx="34" cy="185" r="9" fill="#030c19" stroke="#00d4ff" strokeWidth=".6" opacity=".75"/>
              <circle cx="34" cy="185" r="5" fill="#9d4edd" opacity=".6" filter="url(#gf1)"/>
              <rect x="14" y="254" width="40" height="13" rx="6" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".6" opacity=".75"/>
              <rect x="204" y="158" width="44" height="100" rx="13" fill="url(#bdy)" stroke="#00d4ff" strokeWidth="1" opacity=".75"/>
              <circle cx="226" cy="185" r="9" fill="#030c19" stroke="#00d4ff" strokeWidth=".6" opacity=".75"/>
              <circle cx="226" cy="185" r="5" fill="#9d4edd" opacity=".6" filter="url(#gf1)"/>
              <rect x="206" y="254" width="40" height="13" rx="6" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".6" opacity=".75"/>
              <rect x="82" y="273" width="38" height="42" rx="10" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".8" opacity=".75"/>
              <rect x="140" y="273" width="38" height="42" rx="10" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".8" opacity=".75"/>
              <rect x="76" y="310" width="50" height="14" rx="7" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".7" opacity=".8"/>
              <rect x="134" y="310" width="50" height="14" rx="7" fill="url(#bdy)" stroke="#00d4ff" strokeWidth=".7" opacity=".8"/>
              <g id="rhead">
                <rect x="62" y="38" width="136" height="102" rx="22" fill="url(#hdy)" stroke="#00d4ff" strokeWidth="1.5" opacity=".95"/>
                <rect x="88" y="30" width="84" height="12" rx="5" fill="#0a1828" stroke="#00d4ff" strokeWidth=".8" opacity=".75"/>
                <line x1="130" y1="16" x2="130" y2="32" stroke="#00d4ff" strokeWidth="2" opacity=".9"/>
                <circle id="antdot" cx="130" cy="12" r="6.5" fill="#00d4ff" filter="url(#gf2)" opacity=".95"/>
                <circle cx="130" cy="12" r="3.5" fill="#fff"/>
                <rect x="52" y="58" width="13" height="30" rx="5" fill="#091522" stroke="#00d4ff" strokeWidth=".8" opacity=".8"/>
                <circle cx="58.5" cy="73" r="4" fill="#9d4edd" opacity=".7" filter="url(#gf1)"/>
                <rect x="195" y="58" width="13" height="30" rx="5" fill="#091522" stroke="#00d4ff" strokeWidth=".8" opacity=".8"/>
                <circle cx="201.5" cy="73" r="4" fill="#9d4edd" opacity=".7" filter="url(#gf1)"/>
                <text x="103" y="54.5" fill="#00d4ff" fontFamily="Share Tech Mono" fontSize="6.5" opacity=".65">AI-CORE v3.1</text>
                <ellipse cx="100" cy="90" rx="24" ry="19" fill="#020b18" stroke="#00d4ff" strokeWidth="1.3" opacity=".95"/>
                <ellipse cx="160" cy="90" rx="24" ry="19" fill="#020b18" stroke="#00d4ff" strokeWidth="1.3" opacity=".95"/>
                <ellipse cx="100" cy="90" rx="19" ry="14" fill="url(#egl)" opacity=".22"/>
                <ellipse cx="160" cy="90" rx="19" ry="14" fill="url(#egl)" opacity=".22"/>
                <g id="el">
                  <circle id="eli" cx="100" cy="90" r="12" fill="#002e3d" stroke="#00d4ff" strokeWidth=".6"/>
                  <circle id="elp" cx="100" cy="90" r="8" fill="#00d4ff" filter="url(#gf1)"/>
                  <circle id="elc" cx="100" cy="90" r="4" fill="#ffffff"/>
                  <circle id="els" cx="102" cy="87.5" r="2" fill="rgba(255,255,255,.7)"/>
                </g>
                <g id="er">
                  <circle id="eri" cx="160" cy="90" r="12" fill="#002e3d" stroke="#00d4ff" strokeWidth=".6"/>
                  <circle id="erp" cx="160" cy="90" r="8" fill="#00d4ff" filter="url(#gf1)"/>
                  <circle id="erc" cx="160" cy="90" r="4" fill="#ffffff"/>
                  <circle id="ers" cx="162" cy="87.5" r="2" fill="rgba(255,255,255,.7)"/>
                </g>
                <rect x="88" y="115" width="84" height="17" rx="7" fill="#030c19" stroke="#00d4ff" strokeWidth=".8" opacity=".85"/>
                <g id="mth">
                  <rect x="94"  y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".6"/>
                  <rect x="103" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".45"/>
                  <rect x="112" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".85"/>
                  <rect x="121" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".5"/>
                  <rect x="130" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".9"/>
                  <rect x="139" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".35"/>
                  <rect x="148" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".7"/>
                  <rect x="157" y="119" width="6" height="8" rx="2" fill="#00d4ff" opacity=".4"/>
                </g>
              </g>
            </svg>
            <div className="robot-platform"/>
          </div>
        </div>
      </div>
    </section>
  )
}
