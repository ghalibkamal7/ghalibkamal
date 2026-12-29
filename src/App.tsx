import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Box,
  Braces,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  FileCode2,
  Github,
  GitBranch,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Orbit,
  PanelsTopLeft,
  Server,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { projects, type ProjectCategory } from './data/projects'
import { ProjectCard } from './components/ProjectCard'
import { DevTerminal } from './components/DevTerminal'

const HeroScene = lazy(() => import('./components/HeroScene').then(({ HeroScene }) => ({ default: HeroScene })))

const navigation = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

const education = [
  {
    institution: 'Indian Institute of Technology Madras',
    shortName: 'IIT Madras',
    degree: 'BS in Data Science and Applications',
    status: 'Currently pursuing',
    completed: false,
  },
  {
    institution: 'University of the People',
    shortName: 'University of the People',
    degree: 'BS in Computer Science',
    status: 'Currently pursuing',
    completed: false,
  },
  {
    institution: 'Aligarh Muslim University',
    shortName: 'Aligarh Muslim University',
    degree: 'Class XII — PCB',
    status: 'Completed 2024',
    completed: true,
  },
]

const skills = [
  { name: 'React', icon: FileCode2, note: 'Frontend UI' },
  { name: 'TypeScript', icon: Braces, note: 'Type Safety' },
  { name: 'Next.js', icon: Globe, note: 'Full-Stack Web' },
  { name: 'Three.js', icon: Box, note: '3D & WebGL' },
  { name: 'JavaScript', icon: Code2, note: 'Core Language' },
  { name: 'Python', icon: Cpu, note: 'Backend & AI' },
  { name: 'FastAPI', icon: Server, note: 'REST APIs' },
  { name: 'Node.js', icon: Server, note: 'Runtime & APIs' },
  { name: 'Firebase', icon: Database, note: 'Auth & Realtime DB' },
  { name: 'React Native', icon: Smartphone, note: 'Expo & Mobile' },
  { name: 'Tailwind CSS', icon: PanelsTopLeft, note: 'Design Systems' },
  { name: 'Git & GitHub', icon: GitBranch, note: 'Version Control' },
]

const certificates = [
  'Skill India Certificates',
  'Cisco Participation Certificate',
  'Atingi Machine Learning Certificate',
]

type FilterKey = 'all' | ProjectCategory | 'live'

const projectFilters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'games', label: '3D & Games' },
  { key: 'tools', label: 'AI & Tools' },
  { key: 'live', label: 'Deployments' },
]

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [showTop, setShowTop] = useState(false)
  const [cameraMode, setCameraMode] = useState<'desk' | 'galaxy'>('desk')
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [projectFilter, setProjectFilter] = useState<FilterKey>('all')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return projects
    if (projectFilter === 'live') return projects.filter((p) => 'urlOnly' in p || Boolean(p.live))
    return projects.filter((p) => !('urlOnly' in p) && p.category === projectFilter)
  }, [projectFilter])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      }),
      { threshold: 0.08 },
    )
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))

    return () => revealObserver.disconnect()
  }, [projectFilter])

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      }),
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) sectionObserver.observe(section)
    })

    return () => sectionObserver.disconnect()
  }, [])

  useEffect(() => {
    const updateTopButton = () => setShowTop(window.scrollY > 560)
    updateTopButton()
    window.addEventListener('scroll', updateTopButton, { passive: true })
    return () => window.removeEventListener('scroll', updateTopButton)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    window.scrollTo({ top: 0, behavior })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('KAMALGHALIB690@GMAIL.COM')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = 'mailto:KAMALGHALIB690@GMAIL.COM'
    }
  }

  return (
    <>
      <header className="nav-shell">
        <nav className="nav section" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Ghalib Kamal home" onClick={closeMenu}>
            <span className="brand-mark">GK</span><span className="brand-period">.</span>
          </a>
          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="primary-links"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`} id="primary-links">
            {navigation.map(({ id, label }) => (
              <a
                href={`#${id}`}
                onClick={closeMenu}
                aria-current={activeSection === id ? 'location' : undefined}
                key={id}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open interactive developer terminal"
            title="Open Terminal"
          >
            <Terminal size={16} />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
            title="Toggle theme"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section" id="top" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <div className="dev-status-pill">
              <span className="status-pulse" aria-hidden="true" />
              <span>AVAILABLE FOR COLLABORATION · FULL-STACK &amp; AI</span>
            </div>
            <p className="eyebrow"><span className="eyebrow-index">01</span> Hello, I&apos;m</p>
            <h1 id="hero-title">Ghalib<br />Kamal<span>.</span></h1>
            <p className="hero-role">Computer Science Student <span>&amp; Software Developer.</span></p>
            <p className="hero-intro">I craft interactive web apps, 3D Three.js experiences, and AI-powered tools—turning ideas into fast, practical software.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore My Work <ArrowUpRight size={17} /></a>
              <button className="button secondary" type="button" onClick={() => setTerminalOpen(true)}>
                <Terminal size={16} /> Launch Terminal
              </button>
            </div>
            <div className="social-links" aria-label="Social links">
              <a href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={17} /><span>GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/ghalibkamal7/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={17} /><span>LinkedIn</span>
              </a>
              <a href="mailto:KAMALGHALIB690@GMAIL.COM" aria-label="Email Ghalib Kamal">
                <Mail size={17} /><span>Email</span>
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="visual-topline">
              <span>DEV WORKSPACE // 3D GALAXY</span>
              <span>THREE.JS · WEBGL</span>
            </div>
            <div className="scene-frame">
              <Suspense fallback={<div className="hero-scene scene-loading" />}>
                <HeroScene dark={dark} cameraMode={cameraMode} />
              </Suspense>
              <div className="scene-hud-top">
                <span className="scene-live-badge"><Sparkles size={11} /> LIVE CODING SCENE</span>
                <button
                  type="button"
                  className="scene-mode-btn"
                  onClick={() => setCameraMode((mode) => (mode === 'desk' ? 'galaxy' : 'desk'))}
                >
                  <Orbit size={12} />
                  {cameraMode === 'desk' ? 'Galaxy Orbit' : 'Focus Desk'}
                </button>
              </div>
              <div className="visual-orbit-label">MOVE CURSOR TO ORBIT · BUILD / LEARN / SHIP</div>
            </div>
            <div className="visual-coordinate"><span>BIHAR, INDIA</span><span>CS &amp; DATA SCIENCE</span></div>
          </div>

          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
          <div className="hero-index"><span>LEARNING THROUGH BUILDING</span><span>01 — 07</span></div>
        </section>

        <section className="about section section-rule" id="about" aria-labelledby="about-title">
          <div className="about-heading reveal">
            <p className="eyebrow"><span className="eyebrow-index">02</span> A little about me</p>
            <h2 id="about-title">Learning by<br /><em>making.</em></h2>
          </div>
          <div className="about-copy reveal">
            <p>I&apos;m a student from Bihar, India, pursuing a BS in Data Science and Applications at IIT Madras and a BS in Computer Science at the University of the People.</p>
            <p>I&apos;m interested in software development, AI, and interactive 3D web experiences. Building real-world projects is how I explore ideas, sharpen my engineering skills, and keep growing as a developer.</p>
            <div className="about-code-card" aria-label="Developer profile snippet">
              <div className="code-card-head">
                <span>developer.ts</span>
                <button type="button" onClick={() => setTerminalOpen(true)}>Run in terminal</button>
              </div>
              <pre>
                <code>{`const ghalib = {
  degrees: ['IIT Madras (BS DS)', 'UoPeople (BS CS)'],
  building: ['Full-Stack Apps', 'Three.js Worlds', 'AI Tools'],
  mindset: 'ship -> measure -> iterate',
};`}</code>
              </pre>
            </div>
            <div className="about-note"><MapPin size={15} /><span>Bihar, India</span></div>
          </div>
        </section>

        <section className="education section section-rule" id="education" aria-labelledby="education-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-index">03</span> Education</p>
              <h2 id="education-title">Curious by<br /><em>nature.</em></h2>
            </div>
            <p className="section-note">A continuing education across data science and computer science.</p>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-item reveal" key={item.institution}>
                <span className="education-index">0{index + 1}</span>
                <div className="education-main">
                  <h3>{item.shortName}</h3>
                  <p>{item.degree}</p>
                </div>
                <span className={`education-status${item.completed ? ' completed' : ''}`}>
                  <span className="status-dot" />{item.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="work section section-rule" id="work" aria-labelledby="work-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-index">04</span> Selected work</p>
              <h2 id="work-title">Made with<br /><em>intention.</em></h2>
            </div>
            <p className="section-note">A selection of apps, 3D games, and AI utilities built to solve practical problems.</p>
          </div>

          <div className="project-filters reveal" role="tablist" aria-label="Filter projects by category">
            {projectFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={projectFilter === filter.key}
                className={`filter-pill${projectFilter === filter.key ? ' active' : ''}`}
                onClick={() => setProjectFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                total={filteredProjects.length}
                key={'urlOnly' in project ? project.url : project.name}
              />
            ))}
          </div>
        </section>

        <section className="skills section section-rule" id="skills" aria-labelledby="skills-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-index">05</span> Tech stack</p>
              <h2 id="skills-title">Tools I<br /><em>work with.</em></h2>
            </div>
            <p className="section-note">The languages, frameworks, and platforms powering my builds.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({ name, icon: Icon, note }, index) => (
              <div className="skill-card reveal" key={name}>
                <div className="skill-card-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon size={20} strokeWidth={1.6} /></div>
                <strong>{name}</strong>
                <span className="skill-note">{note}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="certificates section section-rule" id="certificates" aria-labelledby="certificates-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-index">06</span> Certificates</p>
              <h2 id="certificates-title">Learning,<br /><em>recognized.</em></h2>
            </div>
            <p className="section-note">A few milestones from a continuing journey of learning.</p>
          </div>
          <div className="certificate-list">
            {certificates.map((certificate, index) => (
              <article className="certificate-item reveal" key={certificate}>
                <span className="certificate-index">0{index + 1}</span>
                <Award size={19} strokeWidth={1.5} aria-hidden="true" />
                <h3>{certificate}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner reveal">
            <p className="eyebrow"><span className="eyebrow-index">07</span> Contact</p>
            <h2 id="contact-title">Have an idea?<br /><em>Let&apos;s connect.</em></h2>
            <p className="contact-note">For thoughtful conversations, project ideas, or a simple hello.</p>
            <div className="contact-links">
              <a href="mailto:KAMALGHALIB690@GMAIL.COM"><Mail size={18} /><span>KAMALGHALIB690@GMAIL.COM</span><ArrowUpRight size={16} /></a>
              <button type="button" className="contact-copy-btn" onClick={copyEmail}>
                {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedEmail ? 'Email copied!' : 'Copy Email'}</span>
              </button>
              <a href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub</span><ArrowUpRight size={16} /></a>
              <a href="https://www.linkedin.com/in/ghalibkamal7/" target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn</span><ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">GK</span><span className="brand-period">.</span>
        </a>
        <p>Designed &amp; Built by Ghalib Kamal</p>
        <div className="footer-links">
          <a href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href="https://www.linkedin.com/in/ghalibkamal7/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
        </div>
      </footer>

      {showTop && (
        <button className="back-to-top" type="button" onClick={scrollToTop} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
      )}

      <DevTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={() => setDark((v) => !v)}
        onToggleCamera={() => setCameraMode((m) => (m === 'desk' ? 'galaxy' : 'desk'))}
      />
    </>
  )
}

export default App
