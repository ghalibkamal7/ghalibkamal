import { useEffect, useRef, useState } from 'react'
import { Terminal, X } from 'lucide-react'

type DevTerminalProps = {
  open: boolean
  onClose: () => void
  onToggleTheme: () => void
  onToggleCamera: () => void
}

type HistoryEntry = {
  id: number
  command?: string
  lines: string[]
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  whoami      — Developer profile & current focus',
    '  stack       — Core technologies & tools',
    '  education   — Academic background',
    '  projects    — Highlighted builds',
    '  contact     — Email & social links',
    '  galaxy      — Toggle 3D Desk / Galaxy Orbit view',
    '  theme       — Switch dark / light mode',
    '  clear       — Clear terminal output',
  ],
  whoami: [
    'Ghalib Kamal — Computer Science & Data Science Student',
    'Location : Bihar, India',
    'Degrees  : BS Data Science (IIT Madras) · BS CS (UoPeople)',
    'Focus    : Full-Stack Web, Interactive 3D (Three.js), AI Tools',
  ],
  stack: [
    'Frontend : React, TypeScript, Next.js, Tailwind CSS, Three.js, GSAP',
    'Backend  : Node.js, Express, Python, FastAPI, Cloudflare Workers',
    'Mobile   : React Native, Expo, Capacitor, PWA',
    'Data/DB  : Firebase, Git, GitHub, Vite',
  ],
  education: [
    '01. IIT Madras — BS in Data Science and Applications (In Progress)',
    '02. University of the People — BS in Computer Science (In Progress)',
    '03. Aligarh Muslim University — Class XII PCB (Completed 2024)',
  ],
  projects: [
    'Featured builds:',
    '  • GI-Meet    — Real-time video, voice & chat (React, LiveKit, Firebase)',
    '  • GIPlayer   — HLS streaming & offline media PWA (TypeScript, Capacitor)',
    '  • MatchUp    — 3D vintage matchbox card game (Three.js, GSAP)',
    '  • VibeKart   — Mobile-first reseller storefront (Expo, Cloudflare Workers)',
    '  • GI LINK    — Media link resolver API (Python, FastAPI, yt-dlp)',
  ],
  contact: [
    'Email    : KAMALGHALIB690@GMAIL.COM',
    'GitHub   : https://github.com/ghalibkamal7',
    'LinkedIn : https://www.linkedin.com/in/ghalibkamal7/',
  ],
}

export function DevTerminal({ open, onClose, onToggleTheme, onToggleCamera }: DevTerminalProps) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 0,
      lines: [
        'Welcome to ghalib@portfolio:~ zsh',
        'Type "help" or click a command chip below to explore.',
      ],
    },
  ])
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [history])

  if (!open) return null

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    let lines: string[]
    if (cmd === 'theme') {
      onToggleTheme()
      lines = ['✓ Toggled portfolio theme.']
    } else if (cmd === 'galaxy') {
      onToggleCamera()
      lines = ['✓ Switched 3D scene camera mode.']
    } else if (COMMANDS[cmd]) {
      lines = COMMANDS[cmd]
    } else {
      lines = [`zsh: command not found: ${cmd}. Try "help".`]
    }

    setHistory((prev) => [...prev, { id: Date.now(), command: raw.trim(), lines }])
    setInput('')
  }

  return (
    <div className="terminal-backdrop" role="dialog" aria-modal="true" aria-label="Interactive developer terminal" onClick={onClose}>
      <div className="terminal-window" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-header">
          <div className="terminal-dots" aria-hidden="true">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
          <div className="terminal-title">
            <Terminal size={13} />
            <span>ghalib@dev-galaxy: ~/portfolio</span>
          </div>
          <button type="button" className="terminal-close" onClick={onClose} aria-label="Close terminal">
            <X size={16} />
          </button>
        </div>

        <div className="terminal-chips">
          {['whoami', 'stack', 'projects', 'education', 'contact', 'galaxy', 'theme', 'clear'].map((cmd) => (
            <button key={cmd} type="button" onClick={() => runCommand(cmd)}>
              {cmd}
            </button>
          ))}
        </div>

        <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
          {history.map((entry) => (
            <div key={entry.id} className="terminal-block">
              {entry.command && (
                <div className="terminal-cmd-line">
                  <span className="terminal-prompt">➜ ~</span> {entry.command}
                </div>
              )}
              {entry.lines.map((line, i) => (
                <div key={i} className="terminal-output-line">
                  {line}
                </div>
              ))}
            </div>
          ))}

          <form
            className="terminal-input-row"
            onSubmit={(e) => {
              e.preventDefault()
              runCommand(input)
            }}
          >
            <span className="terminal-prompt">➜ ~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (e.g. help, whoami, stack)..."
              aria-label="Terminal command input"
              spellCheck={false}
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
