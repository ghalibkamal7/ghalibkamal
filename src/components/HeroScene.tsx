import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'

type HeroSceneProps = {
  dark?: boolean
  cameraMode?: 'desk' | 'galaxy'
  terminalOpen?: boolean
}

function createCodeScreenTexture(): {
  texture: CanvasTexture
  update: (tick: number, terminalActive: boolean) => void
} {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 640
  const ctx = canvas.getContext('2d')!
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  const codeLines = [
    { indent: 0, tokens: [['import', '#c792ea'], [' { Scene, Camera, WebGL } ', '#e2e8f0'], ['from', '#c792ea'], [" 'three'", '#a5f3a1']] },
    { indent: 0, tokens: [['import', '#c792ea'], [' { GalaxyBackdrop } ', '#e2e8f0'], ['from', '#c792ea'], [" './GalaxyBackdrop'", '#a5f3a1']] },
    { indent: 0, tokens: [] },
    { indent: 0, tokens: [['export const', '#c792ea'], [' developer ', '#82aaff'], ['= ', '#89ddff'], ['createProfile', '#ffcb6b'], ['({', '#89ddff']] },
    { indent: 1, tokens: [['name:', '#f07178'], [" 'Ghalib Kamal'", '#a5f3a1'], [',', '#89ddff']] },
    { indent: 1, tokens: [['degrees:', '#f07178'], [" ['IIT Madras BS DS', 'UoPeople BS CS']", '#a5f3a1'], [',', '#89ddff']] },
    { indent: 1, tokens: [['stack:', '#f07178'], [" ['React', 'TypeScript', 'Three.js', 'FastAPI']", '#a5f3a1'], [',', '#89ddff']] },
    { indent: 1, tokens: [['status:', '#f07178'], [" 'building & shipping'", '#a5f3a1']] },
    { indent: 0, tokens: [['});', '#89ddff']] },
    { indent: 0, tokens: [] },
    { indent: 0, tokens: [['async function', '#c792ea'], [' launchTerminal', '#82aaff'], ['(', '#89ddff'], ['focus', '#f78c6c'], [': boolean) {', '#89ddff']] },
    { indent: 1, tokens: [['if', '#c792ea'], [' (focus) ', '#89ddff'], ['await', '#c792ea'], [' camera.zoomTo', '#ffcb6b'], ['(monitors.primary);', '#e2e8f0']] },
    { indent: 1, tokens: [['return', '#c792ea'], [' <Portfolio ', '#82aaff'], ['scene', '#ffcb6b'], ['="galaxy-3d"', '#a5f3a1'], [' />;', '#89ddff']] },
    { indent: 0, tokens: [['}', '#89ddff']] },
  ]

  const treeItems = [
    ['▾ src', '#cbd5e1', 0],
    ['  ▾ components', '#cbd5e1', 0],
    ['    TS HeroScene.tsx', '#8faeff', 1],
    ['    TS GalaxyBackdrop.tsx', '#94a3b8', 0],
    ['    TS DevTerminal.tsx', '#94a3b8', 0],
    ['    TS ProjectCard.tsx', '#94a3b8', 0],
    ['  ▾ data', '#cbd5e1', 0],
    ['    TS projects.ts', '#94a3b8', 0],
    ['  TS App.tsx', '#94a3b8', 0],
    ['  # styles.css', '#94a3b8', 0],
  ] as const

  const update = (tick: number, terminalActive: boolean) => {
    ctx.fillStyle = '#090d18'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Top tab bar
    ctx.fillStyle = '#111626'
    ctx.fillRect(0, 0, canvas.width, 46)
    ;['#ff5f56', '#ffbd2e', '#27c93f'].forEach((dot, idx) => {
      ctx.fillStyle = dot
      ctx.beginPath()
      ctx.arc(26 + idx * 24, 23, 7, 0, Math.PI * 2)
      ctx.fill()
    })

    // Tabs
    const tabs = ['HeroScene.tsx', 'App.tsx', 'GalaxyBackdrop.tsx']
    let tabX = 190
    tabs.forEach((tab, i) => {
      const w = 185
      ctx.fillStyle = i === 0 ? '#090d18' : '#151c30'
      ctx.fillRect(tabX, 8, w, 38)
      if (i === 0) {
        ctx.fillStyle = terminalActive ? '#ff4d3d' : '#7aa2ff'
        ctx.fillRect(tabX, 8, w, 3)
      }
      ctx.fillStyle = i === 0 ? '#f1f5f9' : '#7b89a8'
      ctx.font = '15px monospace'
      ctx.fillText(tab, tabX + 18, 32)
      tabX += w + 4
    })

    // Explorer sidebar
    ctx.fillStyle = '#0c1120'
    ctx.fillRect(0, 46, 186, canvas.height - 82)
    ctx.strokeStyle = 'rgba(143, 174, 255, 0.14)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(186, 46)
    ctx.lineTo(186, canvas.height - 36)
    ctx.stroke()

    ctx.fillStyle = '#64748b'
    ctx.font = 'bold 12px monospace'
    ctx.fillText('EXPLORER', 18, 72)

    ctx.font = '13px monospace'
    treeItems.forEach(([label, color, active], i) => {
      const y = 100 + i * 26
      if (active) {
        ctx.fillStyle = 'rgba(122, 162, 255, 0.16)'
        ctx.fillRect(4, y - 16, 178, 22)
      }
      ctx.fillStyle = color
      ctx.fillText(label, 12, y)
    })

    // Code area
    const activeLine = Math.floor(tick * 1.35) % codeLines.length
    ctx.font = '19px monospace'
    codeLines.forEach((line, i) => {
      const y = 92 + i * 31
      if (i === activeLine) {
        ctx.fillStyle = terminalActive ? 'rgba(255, 77, 61, 0.12)' : 'rgba(122, 162, 255, 0.1)'
        ctx.fillRect(186, y - 20, 740, 28)
      }
      ctx.fillStyle = '#475569'
      ctx.fillText(String(i + 1).padStart(2, '0'), 204, y)

      let x = 246 + line.indent * 26
      line.tokens.forEach(([text, color]) => {
        ctx.fillStyle = color
        ctx.fillText(text, x, y)
        x += ctx.measureText(text).width
      })

      if (i === activeLine && Math.floor(tick * 3.2) % 2 === 0) {
        ctx.fillStyle = terminalActive ? '#ff6b57' : '#8faeff'
        ctx.fillRect(x + 4, y - 17, 10, 21)
      }
    })

    // Minimap on right
    ctx.fillStyle = '#0b1020'
    ctx.fillRect(926, 46, 98, canvas.height - 82)
    for (let i = 0; i < 24; i++) {
      const w = 18 + ((i * 37) % 58)
      ctx.fillStyle = i % 5 === 0 ? 'rgba(199, 146, 234, 0.38)' : i % 3 === 0 ? 'rgba(130, 170, 255, 0.32)' : 'rgba(165, 243, 161, 0.25)'
      ctx.fillRect(938, 62 + i * 15, w, 5)
    }

    // Integrated bottom terminal strip
    ctx.fillStyle = terminalActive ? '#140c10' : '#0b0f1b'
    ctx.fillRect(186, 514, canvas.width - 186, 90)
    ctx.strokeStyle = terminalActive ? '#ff4d3d' : 'rgba(143, 174, 255, 0.22)'
    ctx.lineWidth = terminalActive ? 2 : 1
    ctx.beginPath()
    ctx.moveTo(186, 514)
    ctx.lineTo(canvas.width, 514)
    ctx.stroke()

    ctx.fillStyle = terminalActive ? '#ff6b57' : '#94a3b8'
    ctx.font = 'bold 13px monospace'
    ctx.fillText(terminalActive ? '● TERMINAL SESSION ACTIVE — ghalib@portfolio:~' : 'TERMINAL   OUTPUT   PROBLEMS (0)', 206, 538)

    ctx.font = '15px monospace'
    ctx.fillStyle = '#4ade80'
    ctx.fillText('➜ ~ npm run dev', 206, 566)
    ctx.fillStyle = '#cbd5e1'
    ctx.fillText(terminalActive ? 'Interactive shell focused on display...' : 'VITE v6 ready · 3,400 galaxy stars · 60fps', 206, 590)

    // Bottom status bar
    ctx.fillStyle = terminalActive ? '#7f1d1d' : '#1b2644'
    ctx.fillRect(0, canvas.height - 36, canvas.width, 36)
    ctx.fillStyle = '#e2e8f0'
    ctx.font = '15px monospace'
    ctx.fillText('main*   ✓ TS 0 errors   Three.js WebGL   UTF-8   Ln 12, Col 34', 18, canvas.height - 13)

    texture.needsUpdate = true
  }

  update(0, false)
  return { texture, update }
}

function createTerminalTexture(): {
  texture: CanvasTexture
  update: (tick: number, terminalActive: boolean) => void
} {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 768
  const ctx = canvas.getContext('2d')!
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  const logs = [
    ['$ whoami', '#8faeff'],
    ['ghalib-kamal · CS & DS', '#f1f5f9'],
    ['$ git status', '#8faeff'],
    ['On branch main (up to date)', '#94a3b8'],
    ['✓ 15+ projects shipped', '#4ade80'],
    ['$ npm run build', '#8faeff'],
    ['tsc -b && vite build', '#cbd5e1'],
    ['✓ built in 1.64s', '#4ade80'],
    ['$ galaxy --arms 4', '#8faeff'],
    ['➜ Warm core + violet/blue', '#c084fc'],
    ['✓ FPS: 60  DrawCalls: low', '#4ade80'],
    ['$ ls certificates/', '#8faeff'],
    ['JPMorgan · Tata · Saylor', '#fbbf24'],
    ['UoPeople · Mastercard', '#fbbf24'],
  ]

  const update = (tick: number, terminalActive: boolean) => {
    ctx.fillStyle = terminalActive ? '#0f090c' : '#080c17'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Header
    ctx.fillStyle = terminalActive ? '#261114' : '#13192b'
    ctx.fillRect(0, 0, canvas.width, 48)
    ctx.fillStyle = terminalActive ? '#ff6b57' : '#94a3b8'
    ctx.font = 'bold 18px monospace'
    ctx.fillText(terminalActive ? '● LIVE SHELL // ACTIVE' : 'TERMINAL // zsh', 22, 31)

    ctx.font = '20px monospace'
    logs.forEach(([text, color], idx) => {
      ctx.fillStyle = color
      ctx.fillText(text, 24, 92 + idx * 36)
    })

    // Blinking cursor line
    const cursorY = 92 + logs.length * 36
    ctx.fillStyle = terminalActive ? '#ff6b57' : '#4ade80'
    ctx.fillText('➜ ~ _', 24, cursorY)
    if (Math.floor(tick * 3.5) % 2 === 0) {
      ctx.fillStyle = terminalActive ? '#ff6b57' : '#8faeff'
      ctx.fillRect(92, cursorY - 18, 12, 22)
    }

    // Animated GPU / CPU bars
    ctx.fillStyle = '#94a3b8'
    ctx.font = 'bold 16px monospace'
    ctx.fillText('SYS // GPU & WEBGL LOAD', 24, 646)
    for (let i = 0; i < 14; i++) {
      const speed = terminalActive ? 4.4 : 2.6
      const h = 18 + Math.abs(Math.sin(tick * speed + i * 0.65)) * 62
      ctx.fillStyle = terminalActive
        ? i % 2 === 0 ? '#ff4d3d' : '#f59e0b'
        : i % 2 === 0 ? '#60a5fa' : '#a855f7'
      ctx.fillRect(24 + i * 33, 742 - h, 22, h)
    }

    texture.needsUpdate = true
  }

  update(0, false)
  return { texture, update }
}

export function HeroScene({ dark = true, cameraMode = 'desk', terminalOpen = false }: HeroSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const modeRef = useRef<'desk' | 'galaxy'>(cameraMode)
  const darkRef = useRef<boolean>(dark)
  const terminalRef = useRef<boolean>(terminalOpen)

  useEffect(() => {
    modeRef.current = cameraMode
  }, [cameraMode])

  useEffect(() => {
    darkRef.current = dark
  }, [dark])

  useEffect(() => {
    terminalRef.current = terminalOpen
  }, [terminalOpen])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch (error) {
      host.dataset.sceneState = 'fallback'
      console.error('Unable to initialize the portfolio hero WebGL scene.', error)
      return
    }

    const scene = new Scene()
    const camera = new PerspectiveCamera(36, 1, 0.1, 100)
    const lookTarget = new Vector3(0, 0.62, 0)
    camera.position.set(3.55, 2.05, 3.85)
    camera.lookAt(lookTarget)

    // Lighting
    const ambient = new AmbientLight(0x9cb6ff, 0.62)
    scene.add(ambient)

    const hemi = new HemisphereLight(0xaec5ff, 0x101322, 0.78)
    scene.add(hemi)

    const screenGlow = new PointLight(0x6e9bff, 3.8, 7)
    screenGlow.position.set(0, 0.92, 0.18)
    scene.add(screenGlow)

    const violetRim = new PointLight(0xc084fc, 2.8, 8)
    violetRim.position.set(-2.3, 1.8, -1.6)
    scene.add(violetRim)

    const warmLamp = new PointLight(0xffb86c, 1.85, 5.5)
    warmLamp.position.set(1.9, 1.45, -0.35)
    scene.add(warmLamp)

    const keyDir = new DirectionalLight(0xeef4ff, 1.0)
    keyDir.position.set(2.8, 4.2, 3.2)
    scene.add(keyDir)

    // Developer Workspace Root
    const workspace = new Group()
    workspace.position.set(0, -0.52, 0)
    workspace.scale.setScalar(0.84)
    scene.add(workspace)

    const deskMat = new MeshStandardMaterial({ color: 0x161b2a, roughness: 0.42, metalness: 0.38 })
    const trimMat = new MeshBasicMaterial({ color: 0x7aa2ff, transparent: true, opacity: 0.7 })
    const darkMetalMat = new MeshStandardMaterial({ color: 0x202638, roughness: 0.28, metalness: 0.78 })
    const brushedSilverMat = new MeshStandardMaterial({ color: 0x7c879f, roughness: 0.32, metalness: 0.8 })

    // Desk top + beveled front edge
    const deskTop = new Mesh(new BoxGeometry(2.62, 0.08, 1.28), deskMat)
    deskTop.position.set(0, 0.32, 0.08)
    workspace.add(deskTop)

    // RGB edge strip under desk
    const deskTrim = new Mesh(new BoxGeometry(2.64, 0.016, 1.3), trimMat)
    deskTrim.position.set(0, 0.275, 0.08)
    workspace.add(deskTrim)

    // Desk legs + floor crossbar
    ;[
      [-1.16, -0.15, -0.4],
      [1.16, -0.15, -0.4],
      [-1.16, -0.15, 0.54],
      [1.16, -0.15, 0.54],
    ].forEach(([lx, ly, lz]) => {
      const leg = new Mesh(new BoxGeometry(0.06, 0.9, 0.06), darkMetalMat)
      leg.position.set(lx, ly, lz)
      workspace.add(leg)
    })

    // Large dark desk mat
    const deskPad = new Mesh(
      new BoxGeometry(1.52, 0.01, 0.56),
      new MeshStandardMaterial({ color: 0x0d1220, roughness: 0.88 }),
    )
    deskPad.position.set(0.04, 0.365, 0.24)
    workspace.add(deskPad)

    // --- High-Res Detailed Dual Monitors ---
    const { texture: codeTex, update: updateCodeTex } = createCodeScreenTexture()
    const { texture: termTex, update: updateTermTex } = createTerminalTexture()

    // Main Monitor
    const mainMonitorGroup = new Group()
    mainMonitorGroup.position.set(0.06, 0.9, -0.28)
    workspace.add(mainMonitorGroup)

    const monitorStandNeck = new Mesh(new BoxGeometry(0.085, 0.38, 0.055), brushedSilverMat)
    monitorStandNeck.position.set(0, -0.35, -0.05)
    mainMonitorGroup.add(monitorStandNeck)

    const monitorStandBase = new Mesh(new BoxGeometry(0.46, 0.022, 0.25), darkMetalMat)
    monitorStandBase.position.set(0, -0.52, 0)
    mainMonitorGroup.add(monitorStandBase)

    const monitorBezel = new Mesh(new BoxGeometry(1.4, 0.86, 0.048), darkMetalMat)
    mainMonitorGroup.add(monitorBezel)

    const mainScreen = new Mesh(
      new PlaneGeometry(1.32, 0.78),
      new MeshBasicMaterial({ map: codeTex, side: DoubleSide }),
    )
    mainScreen.position.z = 0.027
    mainMonitorGroup.add(mainScreen)

    // Power LED on main monitor chin
    const mainLed = new Mesh(
      new SphereGeometry(0.01, 8, 8),
      new MeshBasicMaterial({ color: 0x60a5fa }),
    )
    mainLed.position.set(0.58, -0.405, 0.028)
    mainMonitorGroup.add(mainLed)

    // Monitor Light Bar on top of main monitor
    const lightBar = new Mesh(new CylinderGeometry(0.018, 0.018, 0.62, 12), darkMetalMat)
    lightBar.rotation.z = Math.PI / 2
    lightBar.position.set(0, 0.46, 0.055)
    mainMonitorGroup.add(lightBar)
    const lightBarStrip = new Mesh(
      new BoxGeometry(0.58, 0.008, 0.016),
      new MeshBasicMaterial({ color: 0xfff3d6 }),
    )
    lightBarStrip.position.set(0, 0.445, 0.062)
    mainMonitorGroup.add(lightBarStrip)

    // Side Vertical Monitor
    const sideMonitorGroup = new Group()
    sideMonitorGroup.position.set(-0.9, 0.88, -0.1)
    sideMonitorGroup.rotation.y = 0.44
    workspace.add(sideMonitorGroup)

    const sideArm = new Mesh(new BoxGeometry(0.28, 0.045, 0.045), brushedSilverMat)
    sideArm.position.set(0.18, -0.05, -0.06)
    sideMonitorGroup.add(sideArm)

    const sideBezel = new Mesh(new BoxGeometry(0.5, 0.8, 0.042), darkMetalMat)
    sideMonitorGroup.add(sideBezel)

    const sideScreen = new Mesh(
      new PlaneGeometry(0.45, 0.74),
      new MeshBasicMaterial({ map: termTex, side: DoubleSide }),
    )
    sideScreen.position.z = 0.024
    sideMonitorGroup.add(sideScreen)

    const sideLed = new Mesh(
      new SphereGeometry(0.009, 8, 8),
      new MeshBasicMaterial({ color: 0x4ade80 }),
    )
    sideLed.position.set(0.19, -0.375, 0.025)
    sideMonitorGroup.add(sideLed)

    // --- Detailed Mechanical Keyboard ---
    const keyboardGroup = new Group()
    keyboardGroup.position.set(0, 0.378, 0.22)
    keyboardGroup.rotation.x = 0.08
    workspace.add(keyboardGroup)

    // Keyboard chassis
    const kbChassis = new Mesh(
      new BoxGeometry(0.64, 0.028, 0.235),
      new MeshStandardMaterial({ color: 0x1a1f30, roughness: 0.38, metalness: 0.55 }),
    )
    keyboardGroup.add(kbChassis)

    // Padded wrist rest
    const wristRest = new Mesh(
      new BoxGeometry(0.64, 0.018, 0.085),
      new MeshStandardMaterial({ color: 0x131724, roughness: 0.85 }),
    )
    wristRest.position.set(0, -0.004, 0.165)
    keyboardGroup.add(wristRest)

    // RGB underglow strip
    const keyGlow = new Mesh(
      new BoxGeometry(0.65, 0.008, 0.245),
      new MeshBasicMaterial({ color: 0x7aa2ff, transparent: true, opacity: 0.52 }),
    )
    keyGlow.position.y = -0.012
    keyboardGroup.add(keyGlow)

    // Individual 3D keycaps (5 staggered rows + accent Esc/Enter/Spacebar)
    const keyDarkMat = new MeshStandardMaterial({ color: 0x262e45, roughness: 0.45, metalness: 0.18 })
    const keyLightMat = new MeshStandardMaterial({ color: 0x3b4668, roughness: 0.45, metalness: 0.2 })
    const keyCoralMat = new MeshStandardMaterial({ color: 0xff4d3d, roughness: 0.38, metalness: 0.15, emissive: 0x55120c })
    const keyBlueMat = new MeshStandardMaterial({ color: 0x4f7cff, roughness: 0.38, metalness: 0.15, emissive: 0x10204d })

    const keyRows = 5
    const keyCols = 14
    const keyGeom = new BoxGeometry(0.036, 0.015, 0.032)
    for (let r = 0; r < keyRows; r++) {
      const z = -0.082 + r * 0.041
      if (r === 4) {
        // Bottom modifier row + long spacebar
        const modPositions = [-0.26, -0.21, -0.16, 0.16, 0.21, 0.26]
        modPositions.forEach((kx) => {
          const cap = new Mesh(keyGeom, keyLightMat)
          cap.position.set(kx, 0.02, z)
          keyboardGroup.add(cap)
        })
        const spaceBar = new Mesh(new BoxGeometry(0.245, 0.016, 0.032), keyBlueMat)
        spaceBar.position.set(0, 0.02, z)
        keyboardGroup.add(spaceBar)
      } else {
        for (let c = 0; c < keyCols; c++) {
          const x = -0.266 + c * 0.041
          const isEsc = r === 0 && c === 0
          const isEnter = r === 2 && c === keyCols - 1
          const isMod = c === 0 || c === keyCols - 1
          const mat = isEsc || isEnter ? keyCoralMat : isMod ? keyLightMat : keyDarkMat
          const cap = new Mesh(keyGeom, mat)
          cap.position.set(x, 0.02, z)
          keyboardGroup.add(cap)
        }
      }
    }

    // Wireless Mouse with scroll wheel
    const mouseGroup = new Group()
    mouseGroup.position.set(0.5, 0.384, 0.24)
    workspace.add(mouseGroup)
    const mouseBody = new Mesh(
      new SphereGeometry(0.05, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new MeshStandardMaterial({ color: 0x242c42, roughness: 0.32, metalness: 0.25 }),
    )
    mouseBody.scale.set(0.85, 0.65, 1.35)
    mouseGroup.add(mouseBody)
    const scrollWheel = new Mesh(
      new CylinderGeometry(0.008, 0.008, 0.024, 10),
      new MeshBasicMaterial({ color: 0x60a5fa }),
    )
    scrollWheel.rotation.z = Math.PI / 2
    scrollWheel.position.set(0, 0.026, -0.025)
    mouseGroup.add(scrollWheel)

    // Coffee Mug + Steam Particles
    const mug = new Mesh(
      new CylinderGeometry(0.06, 0.052, 0.13, 20),
      new MeshStandardMaterial({ color: 0xc0aaff, roughness: 0.28, metalness: 0.22 }),
    )
    mug.position.set(0.92, 0.425, 0.18)
    workspace.add(mug)
    const mugHandle = new Mesh(
      new TorusGeometry(0.036, 0.009, 8, 16, Math.PI),
      new MeshStandardMaterial({ color: 0xc0aaff, roughness: 0.3 }),
    )
    mugHandle.rotation.z = -Math.PI / 2
    mugHandle.position.set(0.975, 0.425, 0.18)
    workspace.add(mugHandle)

    const steamGroup = new Group()
    steamGroup.position.set(0.92, 0.52, 0.18)
    workspace.add(steamGroup)
    const steamDots: Mesh[] = []
    for (let i = 0; i < 4; i++) {
      const dot = new Mesh(
        new SphereGeometry(0.018, 8, 8),
        new MeshBasicMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.35 }),
      )
      dot.position.set((i % 2 === 0 ? 1 : -1) * 0.015, i * 0.06, 0)
      steamGroup.add(dot)
      steamDots.push(dot)
    }

    // --- 3. Detailed Coding Developer Character ---
    const devGroup = new Group()
    devGroup.position.set(0, 0.12, 0.72)
    workspace.add(devGroup)

    // Ergonomic Low-Back Chair with Star Base, Wheels & Armrests
    const chairMat = new MeshStandardMaterial({ color: 0x161b2a, roughness: 0.68 })
    const chairSeat = new Mesh(new BoxGeometry(0.58, 0.085, 0.54), chairMat)
    chairSeat.position.set(0, 0.05, 0.04)
    devGroup.add(chairSeat)

    const chairBack = new Mesh(new BoxGeometry(0.46, 0.34, 0.07), chairMat)
    chairBack.position.set(0, 0.24, 0.28)
    chairBack.rotation.x = -0.1
    devGroup.add(chairBack)

    const chairAccent = new Mesh(
      new BoxGeometry(0.28, 0.025, 0.08),
      new MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.7 }),
    )
    chairAccent.position.set(0, 0.37, 0.27)
    devGroup.add(chairAccent)

    // Chair armrests
    ;[-0.31, 0.31].forEach((ax) => {
      const post = new Mesh(new CylinderGeometry(0.018, 0.018, 0.22, 8), darkMetalMat)
      post.position.set(ax, 0.15, 0.04)
      devGroup.add(post)
      const pad = new Mesh(new BoxGeometry(0.075, 0.025, 0.28), chairMat)
      pad.position.set(ax, 0.26, 0.01)
      devGroup.add(pad)
    })

    // Pneumatic cylinder + 5-spoke caster base
    const gasLift = new Mesh(new CylinderGeometry(0.032, 0.036, 0.42, 12), darkMetalMat)
    gasLift.position.set(0, -0.2, 0.04)
    devGroup.add(gasLift)
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2
      const spoke = new Mesh(new BoxGeometry(0.035, 0.028, 0.32), darkMetalMat)
      spoke.rotation.y = angle
      spoke.position.set(Math.sin(angle) * 0.15, -0.4, 0.04 + Math.cos(angle) * 0.15)
      devGroup.add(spoke)
      const wheel = new Mesh(new CylinderGeometry(0.03, 0.03, 0.025, 10), chairMat)
      wheel.rotation.z = Math.PI / 2
      wheel.position.set(Math.sin(angle) * 0.29, -0.435, 0.04 + Math.cos(angle) * 0.29)
      devGroup.add(wheel)
    }

    // Materials for Developer
    const hoodieMat = new MeshStandardMaterial({ color: 0x263354, roughness: 0.78, metalness: 0.08 })
    const cuffMat = new MeshStandardMaterial({ color: 0x1b2540, roughness: 0.85 })
    const jeansMat = new MeshStandardMaterial({ color: 0x181f33, roughness: 0.88 })
    const skinMat = new MeshStandardMaterial({ color: 0xdca47e, roughness: 0.58 })
    const hairMat = new MeshStandardMaterial({ color: 0x14151e, roughness: 0.82 })
    const shoeUpperMat = new MeshStandardMaterial({ color: 0x252c44, roughness: 0.55 })
    const shoeSoleMat = new MeshStandardMaterial({ color: 0xe6e8f2, roughness: 0.6 })
    const shoeStripeMat = new MeshBasicMaterial({ color: 0xff4d3d })
    const headphoneMat = new MeshStandardMaterial({ color: 0x111522, roughness: 0.28, metalness: 0.65 })
    const glassesMat = new MeshStandardMaterial({ color: 0x0f121a, roughness: 0.25, metalness: 0.7 })

    // --- Detailed Legs & Sneakers ---
    const legsGroup = new Group()
    devGroup.add(legsGroup)
    ;[-0.135, 0.135].forEach((lx, sideIdx) => {
      const legUnit = new Group()
      legUnit.position.set(lx, 0.09, -0.02)
      legsGroup.add(legUnit)

      // Thigh extending forward toward desk
      const thigh = new Mesh(new CylinderGeometry(0.082, 0.072, 0.44, 14), jeansMat)
      thigh.rotation.x = Math.PI / 2 - 0.08
      thigh.position.set(0, 0.01, -0.18)
      legUnit.add(thigh)

      // Knee joint
      const knee = new Mesh(new SphereGeometry(0.072, 12, 12), jeansMat)
      knee.position.set(0, -0.01, -0.38)
      legUnit.add(knee)

      // Shin / lower leg
      const shin = new Mesh(new CylinderGeometry(0.068, 0.056, 0.44, 14), jeansMat)
      shin.position.set(0, -0.23, -0.39)
      shin.rotation.x = 0.05
      legUnit.add(shin)

      // Sneaker / Shoe
      const shoeGroup = new Group()
      shoeGroup.position.set(sideIdx === 0 ? -0.015 : 0.015, -0.455, -0.45)
      legUnit.add(shoeGroup)

      const sole = new Mesh(new BoxGeometry(0.11, 0.028, 0.24), shoeSoleMat)
      sole.position.set(0, -0.02, 0)
      shoeGroup.add(sole)

      const upper = new Mesh(new BoxGeometry(0.102, 0.065, 0.19), shoeUpperMat)
      upper.position.set(0, 0.022, 0.015)
      shoeGroup.add(upper)

      const toeBox = new Mesh(new SphereGeometry(0.05, 12, 10), shoeUpperMat)
      toeBox.scale.set(1, 0.65, 1.15)
      toeBox.position.set(0, 0.018, -0.075)
      shoeGroup.add(toeBox)

      const stripe = new Mesh(new BoxGeometry(0.108, 0.014, 0.09), shoeStripeMat)
      stripe.position.set(0, 0.018, 0.0)
      shoeGroup.add(stripe)
    })

    // --- Torso (Hoodie) ---
    const torsoGroup = new Group()
    torsoGroup.position.set(0, 0.37, 0.02)
    torsoGroup.rotation.x = -0.14
    devGroup.add(torsoGroup)

    const torso = new Mesh(new CylinderGeometry(0.205, 0.235, 0.48, 18), hoodieMat)
    torsoGroup.add(torso)

    const hoodCollar = new Mesh(new TorusGeometry(0.17, 0.048, 10, 24), hoodieMat)
    hoodCollar.rotation.x = Math.PI / 2 - 0.15
    hoodCollar.position.set(0, 0.23, -0.02)
    torsoGroup.add(hoodCollar)

    // Hoodie drawstrings on front
    ;[-0.045, 0.045].forEach((dx) => {
      const string = new Mesh(new CylinderGeometry(0.006, 0.006, 0.18, 6), shoeSoleMat)
      string.position.set(dx, 0.13, -0.195)
      string.rotation.x = -0.12
      torsoGroup.add(string)
    })

    // --- Detailed Head, Styled Hair, Glasses & Headphones ---
    const headGroup = new Group()
    headGroup.position.set(0, 0.42, -0.02)
    torsoGroup.add(headGroup)

    // Neck
    const neck = new Mesh(new CylinderGeometry(0.068, 0.078, 0.12, 12), skinMat)
    neck.position.set(0, -0.12, 0.01)
    headGroup.add(neck)

    // Head base
    const head = new Mesh(new SphereGeometry(0.162, 24, 24), skinMat)
    head.scale.set(0.96, 1.04, 1.0)
    headGroup.add(head)

    // Ears
    ;[-1, 1].forEach((side) => {
      const ear = new Mesh(new SphereGeometry(0.036, 10, 10), skinMat)
      ear.scale.set(0.45, 1, 0.85)
      ear.position.set(side * 0.156, -0.005, 0.01)
      headGroup.add(ear)
    })

    // Nose (subtle stylized ridge)
    const nose = new Mesh(new BoxGeometry(0.024, 0.048, 0.032), skinMat)
    nose.position.set(0, -0.015, -0.155)
    nose.rotation.x = 0.2
    headGroup.add(nose)

    // Eyebrows
    ;[-0.052, 0.052].forEach((ex) => {
      const brow = new Mesh(new BoxGeometry(0.048, 0.011, 0.012), hairMat)
      brow.position.set(ex, 0.042, -0.148)
      headGroup.add(brow)
    })

    // Black-framed Glasses
    const glassesGroup = new Group()
    glassesGroup.position.set(0, 0.012, -0.158)
    headGroup.add(glassesGroup)
    ;[-0.052, 0.052].forEach((gx) => {
      const frame = new Mesh(new TorusGeometry(0.036, 0.0055, 8, 16), glassesMat)
      frame.position.set(gx, 0, 0)
      glassesGroup.add(frame)
    })
    const bridge = new Mesh(new BoxGeometry(0.032, 0.007, 0.008), glassesMat)
    glassesGroup.add(bridge)
    ;[-1, 1].forEach((side) => {
      const temple = new Mesh(new BoxGeometry(0.006, 0.007, 0.15), glassesMat)
      temple.position.set(side * 0.105, 0, 0.075)
      temple.rotation.y = side * -0.18
      glassesGroup.add(temple)
    })

    // Detailed Layered Hair (crown + sculpted strands/tufts + fringe + sideburns)
    const hairCrown = new Mesh(
      new SphereGeometry(0.172, 22, 20, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat,
    )
    hairCrown.rotation.x = -0.26
    hairCrown.position.set(0, 0.022, 0.012)
    headGroup.add(hairCrown)

    // Back hair coverage
    const hairBack = new Mesh(
      new SphereGeometry(0.168, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.65),
      hairMat,
    )
    hairBack.rotation.x = 0.85
    hairBack.position.set(0, -0.005, 0.038)
    headGroup.add(hairBack)

    // Sculpted layered top locks for modern developer hairstyle
    const hairTufts: Array<[number, number, number, number, number, number, number, number, number]> = [
      [-0.08, 0.155, -0.06, 0.07, 0.042, 0.11, 0.28, -0.2, 0.25],
      [-0.02, 0.168, -0.05, 0.085, 0.048, 0.12, 0.22, 0.05, 0.12],
      [0.05, 0.16, -0.06, 0.075, 0.044, 0.11, 0.3, 0.18, -0.18],
      [0.10, 0.125, -0.04, 0.058, 0.045, 0.09, 0.15, 0.3, -0.35],
      [-0.05, 0.125, -0.125, 0.065, 0.032, 0.065, 0.55, -0.25, 0.18],
      [0.035, 0.122, -0.128, 0.06, 0.03, 0.065, 0.52, 0.15, -0.2],
      [-0.12, 0.08, 0.02, 0.045, 0.085, 0.09, 0, 0, 0.22],
      [0.12, 0.08, 0.02, 0.045, 0.085, 0.09, 0, 0, -0.22],
    ]
    hairTufts.forEach(([x, y, z, sx, sy, sz, rx, ry, rz]) => {
      const tuft = new Mesh(new SphereGeometry(1, 10, 10), hairMat)
      tuft.scale.set(sx, sy, sz)
      tuft.position.set(x, y, z)
      tuft.rotation.set(rx, ry, rz)
      headGroup.add(tuft)
    })

    // Sideburns
    ;[-0.145, 0.145].forEach((sx) => {
      const burn = new Mesh(new BoxGeometry(0.018, 0.075, 0.036), hairMat)
      burn.position.set(sx, -0.008, -0.02)
      headGroup.add(burn)
    })

    // Over-ear Studio Headphones + Glowing Rings + Mic Boom
    const band = new Mesh(new TorusGeometry(0.186, 0.018, 10, 26, Math.PI), headphoneMat)
    band.position.set(0, 0.028, 0.005)
    headGroup.add(band)

    ;[-1, 1].forEach((side) => {
      const cup = new Mesh(new CylinderGeometry(0.058, 0.058, 0.04, 18), headphoneMat)
      cup.rotation.z = Math.PI / 2
      cup.position.set(side * 0.18, 0.0, 0.005)
      headGroup.add(cup)

      const ring = new Mesh(
        new TorusGeometry(0.038, 0.0065, 8, 22),
        new MeshBasicMaterial({ color: side === -1 ? 0x60a5fa : 0xa855f7 }),
      )
      ring.rotation.y = Math.PI / 2
      ring.position.set(side * 0.202, 0.0, 0.005)
      headGroup.add(ring)
    })

    // Subtle headset microphone boom
    const micBoom = new Mesh(new CylinderGeometry(0.005, 0.005, 0.16, 6), headphoneMat)
    micBoom.rotation.set(0.45, 0, -1.25)
    micBoom.position.set(-0.14, -0.055, -0.075)
    headGroup.add(micBoom)

    // --- Detailed Arms, Wrists, Palms & Articulated Typing Fingers ---
    const createDetailedArm = (side: -1 | 1) => {
      const armRoot = new Group()
      armRoot.position.set(side * 0.235, 0.165, 0.02)
      torsoGroup.add(armRoot)

      // Upper arm
      const upper = new Mesh(new CylinderGeometry(0.055, 0.048, 0.25, 12), hoodieMat)
      upper.position.set(side * 0.02, -0.1, -0.04)
      upper.rotation.set(0.32, 0, side * -0.16)
      armRoot.add(upper)

      // Forearm pivot at elbow
      const forearmGroup = new Group()
      forearmGroup.position.set(side * 0.04, -0.2, -0.085)
      armRoot.add(forearmGroup)

      const elbow = new Mesh(new SphereGeometry(0.048, 10, 10), hoodieMat)
      forearmGroup.add(elbow)

      const forearm = new Mesh(new CylinderGeometry(0.045, 0.036, 0.27, 12), hoodieMat)
      forearm.rotation.set(Math.PI / 2 - 0.15, 0, side * 0.18)
      forearm.position.set(side * -0.025, -0.018, -0.135)
      forearmGroup.add(forearm)

      // Hoodie ribbed cuff
      const cuff = new Mesh(new CylinderGeometry(0.038, 0.036, 0.036, 12), cuffMat)
      cuff.rotation.set(Math.PI / 2 - 0.15, 0, side * 0.18)
      cuff.position.set(side * -0.048, -0.038, -0.26)
      forearmGroup.add(cuff)

      // Hand & individual articulated fingers
      const handGroup = new Group()
      handGroup.position.set(side * -0.056, -0.046, -0.3)
      forearmGroup.add(handGroup)

      const palm = new Mesh(new BoxGeometry(0.072, 0.024, 0.068), skinMat)
      handGroup.add(palm)

      const fingerMeshes: Mesh[] = []
      const fingerOffsets = [-0.026, -0.009, 0.009, 0.026]
      const fingerLengths = [0.038, 0.045, 0.042, 0.032]
      fingerOffsets.forEach((fx, idx) => {
        const finger = new Mesh(new BoxGeometry(0.012, 0.011, fingerLengths[idx]), skinMat)
        finger.position.set(fx, -0.006, -0.046)
        finger.rotation.x = 0.28
        handGroup.add(finger)
        fingerMeshes.push(finger)
      })

      // Thumb
      const thumb = new Mesh(new BoxGeometry(0.013, 0.012, 0.032), skinMat)
      thumb.position.set(side * -0.04, -0.005, -0.012)
      thumb.rotation.set(0.2, side * 0.55, 0)
      handGroup.add(thumb)
      fingerMeshes.push(thumb)

      return { armRoot, forearmGroup, handGroup, fingerMeshes }
    }

    const leftArm = createDetailedArm(-1)
    const rightArm = createDetailedArm(1)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.replaceChildren(renderer.domElement)
    host.dataset.sceneState = 'ready'

    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      renderer.render(scene, camera)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    resize()

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPreference.matches
    let visible = true
    let disposed = false
    let frameId = 0
    let lastFrame = 0
    let elapsed = 0
    let lastScreenUpdate = 0
    let lastTerminalState = false
    let pointerX = 0
    let pointerY = 0

    const draw = (time: number) => {
      frameId = 0
      if (disposed || !visible || document.hidden) return
      if (time - lastFrame >= 16) {
        const dt = Math.min(0.05, lastFrame ? (time - lastFrame) / 1000 : 0.016)
        elapsed += dt
        lastFrame = time

        const termActive = terminalRef.current

        // Update crisp monitor textures (and immediately when terminal toggles)
        if (elapsed - lastScreenUpdate > 0.16 || termActive !== lastTerminalState) {
          updateCodeTex(elapsed, termActive)
          updateTermTex(elapsed, termActive)
          lastScreenUpdate = elapsed
          lastTerminalState = termActive
        }

        // Dynamic screen glow color when terminal launches
        screenGlow.color.setHex(termActive ? 0xff5e4d : 0x6e9bff)
        screenGlow.intensity = termActive ? 4.4 : 3.6
        ;(keyGlow.material as MeshBasicMaterial).color.setHex(termActive ? 0xff4d3d : 0x7aa2ff)
        ;(keyGlow.material as MeshBasicMaterial).opacity = 0.36 + Math.abs(Math.sin(elapsed * 11)) * 0.28

        // Expressive typing animation: arms, wrists & individual fingers tapping keys
        leftArm.forearmGroup.rotation.x = Math.sin(elapsed * 14) * 0.06
        rightArm.forearmGroup.rotation.x = Math.cos(elapsed * 15.5) * 0.06
        leftArm.handGroup.position.x = 0.056 + Math.sin(elapsed * 4.2) * 0.016
        rightArm.handGroup.position.x = -0.056 + Math.cos(elapsed * 3.8) * 0.016

        leftArm.fingerMeshes.forEach((f, i) => {
          f.rotation.x = 0.22 + Math.max(0, Math.sin(elapsed * 19 + i * 1.45)) * 0.42
        })
        rightArm.fingerMeshes.forEach((f, i) => {
          f.rotation.x = 0.22 + Math.max(0, Math.cos(elapsed * 20.5 + i * 1.3)) * 0.42
        })

        // Subtle natural head & breathing motion
        headGroup.rotation.y = Math.sin(elapsed * 0.72) * 0.13 + (termActive ? 0.18 : 0)
        headGroup.rotation.x = Math.sin(elapsed * 1.4) * 0.035 - 0.06
        torsoGroup.position.y = 0.37 + Math.sin(elapsed * 2.1) * 0.008

        // Coffee steam rising
        steamDots.forEach((dot, idx) => {
          const cycle = (elapsed * 0.55 + idx * 0.25) % 1
          dot.position.y = cycle * 0.24
          dot.position.x = Math.sin(elapsed * 2 + idx) * 0.018
          ;(dot.material as MeshBasicMaterial).opacity = (1 - cycle) * 0.35
        })

        // Camera Targets:
        // 1) terminalOpen -> smoothly zoom RIGHT onto the dual displays!
        // 2) 'galaxy' -> wide cinematic angle
        // 3) 'desk' -> ~42° side angle showing hair, glasses, hands, fingers, keyboard & legs
        let targetX = 3.55 + pointerX * 0.58
        let targetY = 2.05 - pointerY * 0.34
        let targetZ = 3.85
        let lookX = 0
        let lookY = 0.62
        let lookZ = 0

        if (termActive) {
          targetX = -0.18 + pointerX * 0.14
          targetY = 0.32 - pointerY * 0.08
          targetZ = 1.65
          lookX = -0.14
          lookY = 0.22
          lookZ = -0.22
        } else if (modeRef.current === 'galaxy') {
          targetX = 4.55 + pointerX * 0.62
          targetY = 2.85 - pointerY * 0.36
          targetZ = 5.75
        }

        const lerp = termActive ? 0.085 : 0.055
        camera.position.x += (targetX - camera.position.x) * lerp
        camera.position.y += (targetY - camera.position.y) * lerp
        camera.position.z += (targetZ - camera.position.z) * lerp
        lookTarget.x += (lookX - lookTarget.x) * lerp
        lookTarget.y += (lookY - lookTarget.y) * lerp
        lookTarget.z += (lookZ - lookTarget.z) * lerp
        camera.lookAt(lookTarget)

        renderer.render(scene, camera)
      }
      if (!reducedMotion) frameId = window.requestAnimationFrame(draw)
    }

    const startAnimation = () => {
      if (!reducedMotion && visible && !document.hidden && frameId === 0) {
        frameId = window.requestAnimationFrame(draw)
      }
    }
    const stopAnimation = () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      frameId = 0
    }
    const updateMotionPreference = () => {
      reducedMotion = motionPreference.matches
      stopAnimation()
      if (reducedMotion) renderer.render(scene, camera)
      else startAnimation()
    }
    const updateVisibility = ([entry]: IntersectionObserverEntry[]) => {
      visible = entry.isIntersecting
      if (visible) startAnimation()
      else stopAnimation()
    }
    const updateDocumentVisibility = () => {
      if (document.hidden) stopAnimation()
      else startAnimation()
    }
    const updatePointer = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    }

    const intersectionObserver = new IntersectionObserver(updateVisibility, { threshold: 0.05 })
    intersectionObserver.observe(host)
    motionPreference.addEventListener('change', updateMotionPreference)
    document.addEventListener('visibilitychange', updateDocumentVisibility)
    host.addEventListener('pointermove', updatePointer, { passive: true })
    startAnimation()

    return () => {
      disposed = true
      stopAnimation()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      motionPreference.removeEventListener('change', updateMotionPreference)
      document.removeEventListener('visibilitychange', updateDocumentVisibility)
      host.removeEventListener('pointermove', updatePointer)
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      codeTex.dispose()
      termTex.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="hero-scene" />
}
