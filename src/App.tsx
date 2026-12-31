import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Orbit,
  Terminal,
  X,
} from 'lucide-react'
import { projects, type ProjectCategory } from './data/projects'
import { ProjectCard } from './components/ProjectCard'
import { DevTerminal } from './components/DevTerminal'

const HeroScene = lazy(() => import('./components/HeroScene').then(({ HeroScene }) => ({ default: HeroScene })))
const GalaxyBackdrop = lazy(() => import('./components/GalaxyBackdrop').then(({ GalaxyBackdrop }) => ({ default: GalaxyBackdrop })))

const navigation = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

const toolkitCards = [
  {
    title: 'Frontend & UI',
    badge: 'Interface',
    badgeClass: 'pill-coral',
    description: 'Building fast, responsive, accessible interfaces with modern component architectures.',
    tags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: '3D & Creative Dev',
    badge: 'Interactive',
    badgeClass: 'pill-indigo',
    description: 'Crafting WebGL galaxy scenes, 3D card games, and smooth motion choreography.',
    tags: ['Three.js', 'WebGL', 'GSAP', 'Howler.js'],
  },
  {
    title: 'Backend & APIs',
    badge: 'Systems',
    badgeClass: 'pill-emerald',
    description: 'Designing REST APIs, real-time signaling, media pipelines, and serverless logic.',
    tags: ['Node.js', 'Express', 'Python', 'FastAPI'],
  },
  {
    title: 'Mobile & PWA',
    badge: 'Cross-Platform',
    badgeClass: 'pill-amber',
    description: 'Shipping offline-ready web apps and mobile experiences from a single codebase.',
    tags: ['React Native', 'Expo', 'Capacitor', 'PWA'],
  },
  {
    title: 'Cloud & Realtime',
    badge: 'Infrastructure',
    badgeClass: 'pill-coral',
    description: 'Authentication, live databases, WebRTC rooms, and edge deployments.',
    tags: ['Firebase', 'LiveKit', 'Cloudflare Workers', 'Vercel'],
  },
  {
    title: 'Data & Workflow',
    badge: 'Foundations',
    badgeClass: 'pill-indigo',
    description: 'Data science fundamentals, clean version control, and rapid prototyping.',
    tags: ['Data Science', 'ML Basics', 'Git', 'GitHub'],
  },
]

const certificates = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorganChase · Forage',
    label: 'Issued Jun 2026 · ID: xNy4ycNxWc9d9DWXp',
    badge: 'Software Eng',
    badgeClass: 'pill-coral',
    url: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_6a36229946f317f60a2c1928_1781956424857_completion_certificate.pdf',
    index: '01',
  },
  {
    title: 'GenAI Powered Data Analytics',
    issuer: 'Tata · Forage',
    label: 'Issued Jun 2026 · ID: xQ5od3YDd3dvsdHHx',
    badge: 'GenAI / Data',
    badgeClass: 'pill-indigo',
    url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_697281d76baa20bfff1a4c3c_1782181396321_completion_certificate.pdf',
    index: '02',
  },
  {
    title: 'CS107: C++ Programming',
    issuer: 'Saylor University',
    label: 'Issued Jun 2026 · ID: 2685821477GK',
    badge: 'Core CS',
    badgeClass: 'pill-amber',
    url: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=2685821477GK',
    index: '03',
  },
  {
    title: 'AI and Automation in the Workplace',
    issuer: 'University of the People',
    label: 'Issued Jul 2026 · ID: 52755721-4c74-42f6',
    badge: 'AI / Automation',
    badgeClass: 'pill-emerald',
    url: 'https://co-curricular-events.uopeople.edu/credentials/52755721-4c74-42f6-bf72-88618e275367',
    index: '04',
  },
  {
    title: 'Cybersecurity Job Simulation',
    issuer: 'Mastercard · Forage',
    label: 'Issued Jun 2026 · ID: mJ6vJdXH49Bqephkg',
    badge: 'Cybersecurity',
    badgeClass: 'pill-coral',
    url: 'https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6a36229946f317f60a2c1928_1781957875888_completion_certificate.pdf',
    index: '05',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Quantium · Forage',
    label: 'Issued Jun 2026 · ID: YknhfTeJELgsbyXt6',
    badge: 'Data Analytics',
    badgeClass: 'pill-indigo',
    url: 'https://www.theforage.com/completion-certificates/32A6DqtsbF7LbKdcq/NkaC7knWtjSbi6aYv_32A6DqtsbF7LbKdcq_6a36229946f317f60a2c1928_1781957410043_completion_certificate.pdf',
    index: '06',
  },
  {
    title: 'SOAR — AI to Acquire',
    issuer: 'Microsoft',
    label: 'Artificial Intelligence Foundations',
    badge: 'Microsoft AI',
    badgeClass: 'pill-amber',
    index: '07',
  },
  {
    title: 'Machine Learning & AI',
    issuer: 'Atingi',
    label: 'Atingi Machine Learning Certificate',
    badge: 'ML / AI',
    badgeClass: 'pill-emerald',
    index: '08',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    label: 'HP LIFE Online Course',
    badge: 'Data Science',
    badgeClass: 'pill-coral',
    index: '09',
  },
]

const journeyMilestones = [
  {
    year: '2022',
    title: 'Class X (10th)',
    org: 'Delhi Public School',
    description: 'Completed secondary school education and built early curiosity for science, mathematics, and computers.',
    badge: 'Completed',
    badgeClass: 'pill-emerald',
  },
  {
    year: '2024',
    title: 'Class XII — PCB',
    org: 'Aligarh Muslim University',
    description: 'Completed senior secondary education with a strong analytical foundation and started exploring software development.',
    badge: 'Completed',
    badgeClass: 'pill-emerald',
  },
  {
    year: '2026',
    title: 'BS Data Science & Applications',
    org: 'IIT Madras',
    description: 'Pursuing data science, mathematics, programming, and real-world problem solving through the IIT Madras program.',
    badge: 'In Progress',
    badgeClass: 'pill-amber',
  },
  {
    year: '2026',
    title: 'BS Computer Science',
    org: 'University of the People',
    description: 'Deepening core CS foundations—algorithms, systems, databases, and full-stack software engineering.',
    badge: 'In Progress',
    badgeClass: 'pill-indigo',
  },
]

type FilterKey = 'all' | ProjectCategory | 'live'

const projectFilters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All (15)' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'games', label: '3D & Games' },
  { key: 'tools', label: 'AI & Tools' },
  { key: 'live', label: 'Deployments' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [showTop, setShowTop] = useState(false)
  const [cameraMode, setCameraMode] = useState<'desk' | 'galaxy'>('desk')
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [projectFilter, setProjectFilter] = useState<FilterKey>('all')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [certProgress, setCertProgress] = useState(33)
  const certTrackRef = useRef<HTMLDivElement>(null)

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return projects
    if (projectFilter === 'live') return projects.filter((p) => 'urlOnly' in p || Boolean(p.live))
    return projects.filter((p) => !('urlOnly' in p) && p.category === projectFilter)
  }, [projectFilter])

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
  }, [])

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

  const handleCertScroll = () => {
    const el = certTrackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) {
      setCertProgress(100)
      return
    }
    setCertProgress(Math.round((el.scrollLeft / maxScroll) * 100))
  }

  const scrollCerts = (dir: -1 | 1) => {
    const el = certTrackRef.current
    if (!el) return
    el.scrollBy({ left: dir * 360, behavior: 'smooth' })
  }

  return (
    <div className="editorial-shell">
      <div className="ambient-glow ambient-glow-hero" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-mid" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-low" aria-hidden="true" />

      {/* Centered Floating Glassmorphic Pill Navbar */}
      <header className="pill-nav-wrap">
        <nav className="pill-nav" aria-label="Primary navigation">
          <a className="pill-brand" href="#top" onClick={closeMenu}>
            <span className="pill-dot" aria-hidden="true" />
            <span>GK</span>
          </a>

          <div className={`pill-links${menuOpen ? ' open' : ''}`} id="primary-links">
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={closeMenu}
                aria-current={activeSection === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="pill-icon-btn"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open interactive developer terminal"
            title="Open Terminal"
          >
            <Terminal size={15} />
          </button>

          <button
            type="button"
            className="pill-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="primary-links"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </nav>
      </header>

      <main>
        {/* Editorial Hero: Layer 1 Galaxy → Layer 2 solid PORTFOLIO → Layer 3 Developer & Desk */}
        <section className="reel-hero" id="top" aria-labelledby="hero-name">
          {/* Layer 1 (z-index: 1): Galaxy & Orbit Rings strictly BEHIND "PORTFOLIO" */}
          <div className="hero-galaxy-layer" aria-hidden="true">
            <Suspense fallback={null}>
              <GalaxyBackdrop />
            </Suspense>
          </div>

          <div className="hero-top-row">
            <div className="hero-top-kicker">
              <span className="status-pulse" aria-hidden="true" />
              <span>GHALIB KAMAL · CS &amp; DATA SCIENCE</span>
            </div>
            <button
              type="button"
              className="scene-mode-btn"
              onClick={() => setCameraMode((m) => (m === 'desk' ? 'galaxy' : 'desk'))}
            >
              <Orbit size={12} />
              {cameraMode === 'desk' ? 'Galaxy Orbit' : 'Focus Desk'}
            </button>
          </div>

          {/* Layer 2 (z-index: 2): Solid Coral "PORTFOLIO" positioned high just below nav */}
          <div className="hero-stage">
            <h1 className="giant-portfolio-word" aria-hidden="true">PORTFOLIO</h1>
            <span className="float-badge float-badge-1 pill-amber">Full-Stack Dev</span>
            <span className="float-badge float-badge-2 pill-indigo">Three.js / 3D</span>
          </div>

          {/* Layer 3 (z-index: 3): Developer & Desk transparent canvas in front, lower so monitors touch only bottom of "PORTFOLIO" */}
          <div className="hero-dev-layer">
            <Suspense fallback={null}>
              <HeroScene dark={true} cameraMode={cameraMode} terminalOpen={terminalOpen} />
            </Suspense>
          </div>

          <div className="hero-bottom-meta">
            <div className="hero-identity">
              <h2 id="hero-name">Ghalib Kamal<span>.</span></h2>
              <p>Computer Science &amp; Data Science student crafting interactive web apps, 3D experiences, and AI-powered tools.</p>
            </div>
            <div className="hero-cta-group">
              <a href="#work" className="reel-btn-primary">
                Explore Work <ArrowUpRight size={16} />
              </a>
              <button type="button" className="reel-btn-ghost" onClick={() => setTerminalOpen(true)}>
                <Terminal size={15} /> Launch Terminal
              </button>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="reel-section about-reel" id="about" aria-labelledby="about-title">
          <div className="about-reel-grid">
            <div className="about-reel-copy reveal">
              <p className="reel-kicker">01 — ABOUT ME</p>
              <h2 className="reel-heading" id="about-title">
                LEARNING<br /><span>BY MAKING.</span>
              </h2>
              <p className="reel-lead">
                I&apos;m a developer from Bihar, India, pursuing a <strong>BS in Data Science and Applications at IIT Madras</strong> and a <strong>BS in Computer Science at University of the People</strong>.
              </p>
              <p className="reel-body">
                Building real software is how I learn—from real-time WebRTC video platforms and offline media PWAs to 3D Three.js games and FastAPI utilities.
              </p>
              <div className="about-location">
                <MapPin size={15} />
                <span>Bihar, India · Available for collaboration</span>
              </div>
            </div>

            <div className="about-code-card about-code-feature reveal" aria-label="Developer profile snippet">
              <div className="code-card-head">
                <span>developer.ts</span>
                <button type="button" onClick={() => setTerminalOpen(true)}>Run in terminal</button>
              </div>
              <pre>
                <code>{`const ghalib = {
  role:    'CS & Data Science Student / Dev',
  degrees: [
    'IIT Madras — BS Data Science',
    'University of the People — BS CS',
  ],
  focus:   ['Full-Stack', 'Three.js 3D', 'AI Tools'],
  shipped: '15+ web apps, games & APIs',
  status:  'shipping -> learning -> repeating',
};`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section className="reel-section" id="work" aria-labelledby="work-title">
          <div className="reel-section-head reveal">
            <div>
              <p className="reel-kicker">02 — SELECTED WORK</p>
              <h2 className="reel-heading" id="work-title">
                BUILT WITH<br /><span>INTENTION.</span>
              </h2>
            </div>
            <div className="project-filters" role="tablist" aria-label="Filter projects by category">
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
          </div>

          <div className="reel-project-grid">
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

        {/* THE TOOLKIT. (2x3 Bento Grid) */}
        <section className="reel-section" id="skills" aria-labelledby="skills-title">
          <div className="reel-section-head reveal">
            <div>
              <p className="reel-kicker">03 — CAPABILITIES</p>
              <h2 className="reel-heading" id="skills-title">
                THE<br /><span>TOOLKIT.</span>
              </h2>
            </div>
            <p className="reel-section-note">
              Core technologies, frameworks, and tools I use to take ideas from prototype to production.
            </p>
          </div>

          <div className="toolkit-grid">
            {toolkitCards.map((card, index) => (
              <article className="toolkit-card reveal" key={card.title}>
                <div className="toolkit-card-top">
                  <span className="toolkit-index">0{index + 1}</span>
                  <span className={`micro-pill ${card.badgeClass}`}>{card.badge}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="toolkit-tags">
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MY CERTIFICATES. (Horizontal Carousel + Progress Bar) */}
        <section className="reel-section" id="certificates" aria-labelledby="certs-title">
          <div className="reel-section-head reveal">
            <div>
              <p className="reel-kicker">04 — RECOGNITION</p>
              <h2 className="reel-heading" id="certs-title">
                MY<br /><span>CERTIFICATES.</span>
              </h2>
            </div>
            <div className="carousel-controls">
              <button type="button" onClick={() => scrollCerts(-1)} aria-label="Scroll certificates left">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => scrollCerts(1)} aria-label="Scroll certificates right">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="cert-carousel" ref={certTrackRef} onScroll={handleCertScroll}>
            {certificates.map((cert) => (
              <article className="cert-reel-card reveal" key={cert.label}>
                <div className="cert-reel-frame">
                  <div className="cert-reel-top">
                    <Award size={20} strokeWidth={1.6} />
                    <span className={`micro-pill ${cert.badgeClass}`}>{cert.badge}</span>
                  </div>
                  <div className="cert-reel-body">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <h3>{cert.title}</h3>
                    <p>{cert.label}</p>
                  </div>
                  <div className="cert-reel-footer">
                    <span>CERT // {cert.index}</span>
                    {'url' in cert && cert.url ? (
                      <a href={cert.url} target="_blank" rel="noreferrer" className="cert-verify-link">
                        Verify <ArrowUpRight size={12} />
                      </a>
                    ) : (
                      <span>VERIFIED</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="cert-progress-track" aria-hidden="true">
            <div className="cert-progress-bar" style={{ width: `${Math.max(24, certProgress)}%` }} />
          </div>
        </section>

        {/* MY JOURNEY. (Glowing Curved Coral SVG Timeline) */}
        <section className="reel-section" id="journey" aria-labelledby="journey-title">
          <div className="reel-section-head reveal">
            <div>
              <p className="reel-kicker">05 — TIMELINE</p>
              <h2 className="reel-heading" id="journey-title">
                MY<br /><span>JOURNEY.</span>
              </h2>
            </div>
            <p className="reel-section-note">
              From curiosity to shipping full-stack apps, 3D experiences, and AI tools across two degrees.
            </p>
          </div>

          <div className="journey-stage reveal">
            <svg className="journey-curve" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="glow-coral" x="-20%" y="-40%" width="140%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 40 120 C 200 30, 340 150, 520 80 C 700 10, 860 130, 1160 55"
                fill="none"
                stroke="#ff4d3d"
                strokeWidth="3"
                filter="url(#glow-coral)"
                strokeLinecap="round"
              />
              <circle cx="150" cy="78" r="6" fill="#ff6b57" filter="url(#glow-coral)" />
              <circle cx="450" cy="100" r="6" fill="#ff6b57" filter="url(#glow-coral)" />
              <circle cx="750" cy="58" r="6" fill="#ff6b57" filter="url(#glow-coral)" />
              <circle cx="1050" cy="76" r="6" fill="#ff6b57" filter="url(#glow-coral)" />
            </svg>

            <div className="journey-grid">
              {journeyMilestones.map((step, idx) => (
                <article className={`journey-card journey-card-${idx}`} key={`${step.year}-${step.title}`}>
                  <div className="journey-card-top">
                    <span className="journey-year">{step.year}</span>
                    <span className={`micro-pill ${step.badgeClass}`}>{step.badge}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <span className="journey-org">{step.org}</span>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="reel-contact" id="contact" aria-labelledby="contact-title">
          <div className="reel-contact-inner reveal">
            <p className="reel-kicker">06 — CONTACT</p>
            <h2 className="reel-heading contact-big" id="contact-title">
              LET&apos;S<br /><span>CONNECT.</span>
            </h2>
            <p className="reel-body">For collaborations, internships, project ideas, or just a quick hello.</p>

            <div className="reel-contact-actions">
              <a href="mailto:KAMALGHALIB690@GMAIL.COM" className="reel-btn-primary">
                <Mail size={16} /> KAMALGHALIB690@GMAIL.COM <ArrowUpRight size={15} />
              </a>
              <button type="button" className="reel-btn-ghost" onClick={copyEmail}>
                {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
              </button>
              <a href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer" className="reel-btn-ghost">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href="https://www.linkedin.com/in/ghalibkamal7/" target="_blank" rel="noreferrer" className="reel-btn-ghost">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="reel-footer">
        <a href="#top" className="pill-brand">
          <span className="pill-dot" aria-hidden="true" />
          <span>GHALIB KAMAL</span>
        </a>
        <p>Designed &amp; Built with React, TypeScript &amp; Three.js</p>
        <div className="reel-footer-links">
          <a href="https://github.com/ghalibkamal7" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/ghalibkamal7/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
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
        onToggleTheme={() => {}}
        onToggleCamera={() => setCameraMode((m) => (m === 'desk' ? 'galaxy' : 'desk'))}
      />
    </div>
  )
}

export default App
