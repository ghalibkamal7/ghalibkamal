import { Suspense, lazy, useEffect, useState } from 'react'
import { ArrowUpRight, Github, Moon, Sun, Menu, X } from 'lucide-react'
import { projects } from './data/projects'
import { ProjectCard } from './components/ProjectCard'

const HeroScene = lazy(() => import('./components/HeroScene').then(({ HeroScene }) => ({ default: HeroScene })))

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
          <a className="brand" href="#top" aria-label="Ghalib Kamal home">
            <span className="brand-mark">GK</span><span className="brand-period">.</span>
          </a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="resume.html" onClick={closeMenu}>Resume</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
          <button className="icon-button" type="button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero section" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="eyebrow-index">01</span> Developer &amp; builder</p>
            <h1 id="hero-title">Ghalib<br /><em>Kamal.</em></h1>
            <p className="hero-intro">I build polished digital products, interactive experiences, and modern web applications.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore work <ArrowUpRight size={17} /></a>
              <a className="button ghost" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            </div>
          </div>
          <div className="hero-visual reveal" aria-hidden="true">
            <div className="visual-caption"><span>FORM STUDY</span><span>01 / 13</span></div>
            <div className="scene-frame">
              <Suspense fallback={<div className="hero-scene scene-loading" />}>
                <HeroScene />
              </Suspense>
            </div>
            <div className="visual-coordinate"><span>GK—01</span><span>AN EXERCISE IN ORBIT</span></div>
          </div>
          <div className="hero-index">
            <span>PORTFOLIO</span>
            <span>01—05</span>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-index">02</span> Selected work</p>
              <h2>Projects with<br /><em>purpose.</em></h2>
            </div>
            <p className="section-note">Apps, tools, and interactive experiences—made to work beautifully.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                project={project}
                key={'urlOnly' in project ? project.url : project.name}
              />
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-heading reveal">
            <p className="eyebrow"><span className="eyebrow-index">03</span> About</p>
            <h2>Building at the intersection of <em>code</em> and <em>experience.</em></h2>
          </div>
          <div className="about-copy reveal">
            <p>I focus on building responsive, accessible, and purposeful applications. My work spans real-time communication, media experiences, 3D interaction, and modern web development.</p>
            <a className="text-link" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-index">04</span> Capabilities</p>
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
            <p className="eyebrow"><span className="eyebrow-index">05</span> Let&apos;s connect</p>
            <h2>Have a project<br /><em>in mind?</em></h2>
            <a className="button primary" href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer">
              Find me on GitHub <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">GK</span><span className="brand-period">.</span>
        </a>
        <p>© {new Date().getFullYear()} Ghalib Kamal</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
