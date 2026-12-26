import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Moon, Sun, Menu, X } from 'lucide-react'

type Project = {
  name: string
  description: string
  tech: string[]
  repo: string
  live?: string
  number: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'GI-Meet',
    description: 'A real-time communication platform with chat, voice and video calls, group meetings, stories, rooms, and live streaming features.',
    tech: ['React', 'Vite', 'Firebase', 'LiveKit', 'Node.js'],
    repo: 'https://github.com/ghalibkamal7/GI-Meet',
    live: 'https://gimeet.vercel.app',
  },
  {
    number: '02',
    name: 'GIPlayer',
    description: 'A premium installable media PWA with HLS playback, local files, subtitles, gesture controls, offline support, and playback memory.',
    tech: ['React', 'TypeScript', 'HLS.js', 'PWA', 'Tailwind CSS'],
    repo: 'https://github.com/ghalibkamal7/giplayer',
    live: 'https://giplayer.vercel.app',
  },
  {
    number: '03',
    name: 'MatchUp',
    description: 'A 3D vintage matchbox card game built as an interactive web experience.',
    tech: ['JavaScript', 'Three.js', 'GSAP', 'Howler.js', 'Vite'],
    repo: 'https://github.com/ghalibkamal7/MatchUp',
  },
  {
    number: '04',
    name: 'InstaTrack',
    description: 'A JavaScript web application built with React and an Express-based development setup.',
    tech: ['React', 'JavaScript', 'Express', 'Vite'],
    repo: 'https://github.com/ghalibkamal7/instatrack',
  },
  {
    number: '05',
    name: 'Sahil Chowmein',
    description: 'A Next.js restaurant website for browsing the Sahil Chowmein food experience.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/ghalibkamal7/sahilchowmein',
    live: 'https://sahilchowmein.vercel.app',
  },
]

const skills = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Vite',
  'Node.js', 'Firebase', 'Three.js', 'Tailwind CSS', 'PWA',
]

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle('visible', entry.isIntersecting)),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Ghalib Kamal home">GK<span>.</span></a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="/ghalibkamal/resume.html" onClick={closeMenu}>Resume</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
          <button className="icon-button" type="button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> Developer &amp; builder</p>
            <h1>Ghalib<br /><em>Kamal.</em></h1>
            <p className="hero-intro">I build polished digital products, interactive experiences, and modern web applications.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore work <ArrowUpRight size={17} /></a>
              <a className="button ghost" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            </div>
          </div>
          <div className="hero-mark reveal" aria-hidden="true">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <span>GK</span>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading reveal">
            <p className="eyebrow"><span /> Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.name}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <div className="project-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" aria-label={`View ${project.name} live`}>
                        <ArrowUpRight size={18} />
                      </a>
                    )}
                    <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>
                      <Github size={18} />
                    </a>
                  </div>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul aria-label={`${project.name} technologies`}>
                  {project.tech.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-heading reveal">
            <p className="eyebrow"><span /> About</p>
            <h2>Building at the intersection of <em>code</em> and <em>experience.</em></h2>
          </div>
          <div className="about-copy reveal">
            <p>I focus on building responsive, accessible, and purposeful applications. My work spans real-time communication, media experiences, 3D interaction, and modern web development.</p>
            <a className="text-link" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow"><span /> Capabilities</p>
            <h2>Tools I use.</h2>
          </div>
          <div className="skill-list reveal">
            {skills.map((skill, index) => (
              <div className="skill" key={skill}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{skill}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow"><span /> Let&apos;s connect</p>
            <h2>Have a project in mind?</h2>
            <a className="button primary" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer">
              Find me on GitHub <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top">GK<span>.</span></a>
        <p>© {new Date().getFullYear()} Ghalib Kamal</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
