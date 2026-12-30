import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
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
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from 'three'

type HeroSceneProps = {
  dark?: boolean
  cameraMode?: 'desk' | 'galaxy'
}

function createStarTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.22, 'rgba(220, 235, 255, 0.85)')
  gradient.addColorStop(0.55, 'rgba(143, 174, 255, 0.24)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function createCodeScreenTexture(): { texture: CanvasTexture; update: (tick: number) => void } {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext('2d')!
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  const codeLines = [
    { indent: 0, tokens: [['import', '#c792ea'], [' { Scene, WebGL } ', '#e2e8f0'], ['from', '#c792ea'], [" 'three'", '#a5f3a1']] },
    { indent: 0, tokens: [['const', '#c792ea'], [' dev ', '#82aaff'], ['= ', '#89ddff'], ['createDeveloper', '#ffcb6b'], ['({', '#89ddff']] },
    { indent: 1, tokens: [['name:', '#f07178'], [" 'Ghalib Kamal'", '#a5f3a1'], [',', '#89ddff']] },
    { indent: 1, tokens: [['focus:', '#f07178'], [" ['AI', 'Full-Stack', '3D']", '#a5f3a1'], [',', '#89ddff']] },
    { indent: 1, tokens: [['mode:', '#f07178'], [" 'shipping'", '#a5f3a1']] },
    { indent: 0, tokens: [['});', '#89ddff']] },
    { indent: 0, tokens: [] },
    { indent: 0, tokens: [['async function', '#c792ea'], [' buildGalaxy', '#82aaff'], ['() {', '#89ddff']] },
    { indent: 1, tokens: [['const', '#c792ea'], [' stars ', '#e2e8f0'], ['= ', '#89ddff'], ['await', '#c792ea'], [' renderUniverse', '#ffcb6b'], ['(2400);', '#f78c6c']] },
    { indent: 1, tokens: [['if', '#c792ea'], [' (stars.ready) ', '#89ddff'], ['dev.code', '#82aaff'], ['();', '#89ddff']] },
    { indent: 1, tokens: [['return', '#c792ea'], [' <Portfolio ', '#82aaff'], ['theme', '#ffcb6b'], ['="premium"', '#a5f3a1'], [' />;', '#89ddff']] },
    { indent: 0, tokens: [['}', '#89ddff']] },
  ]

  const update = (tick: number) => {
    ctx.fillStyle = '#0b0f1c'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // IDE top bar
    ctx.fillStyle = '#13192c'
    ctx.fillRect(0, 0, canvas.width, 28)
    ;['#ff5f56', '#ffbd2e', '#27c93f'].forEach((dot, idx) => {
      ctx.fillStyle = dot
      ctx.beginPath()
      ctx.arc(16 + idx * 16, 14, 4.5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#7f8ab0'
    ctx.font = '12px monospace'
    ctx.fillText('PortfolioScene.tsx — ghalibkamal7.github.io', 76, 18)

    // Sidebar
    ctx.fillStyle = '#0f1424'
    ctx.fillRect(0, 28, 72, canvas.height - 28)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 1 ? 'rgba(143, 174, 255, 0.28)' : 'rgba(143, 174, 255, 0.1)'
      ctx.fillRect(10, 44 + i * 24, 52, 8)
    }

    // Code lines with subtle typing pulse
    const activeLine = Math.floor(tick * 1.4) % codeLines.length
    ctx.font = '13px monospace'
    codeLines.forEach((line, i) => {
      const y = 54 + i * 21
      if (i === activeLine) {
        ctx.fillStyle = 'rgba(143, 174, 255, 0.08)'
        ctx.fillRect(72, y - 14, canvas.width - 72, 20)
      }
      ctx.fillStyle = '#4a5578'
      ctx.fillText(String(i + 1).padStart(2, '0'), 82, y)

      let x = 112 + line.indent * 18
      line.tokens.forEach(([text, color]) => {
        ctx.fillStyle = color
        ctx.fillText(text, x, y)
        x += ctx.measureText(text).width
      })

      if (i === activeLine && Math.floor(tick * 3) % 2 === 0) {
        ctx.fillStyle = '#8faeff'
        ctx.fillRect(x + 2, y - 11, 7, 14)
      }
    })

    // Bottom status bar
    ctx.fillStyle = '#1b2644'
    ctx.fillRect(0, canvas.height - 22, canvas.width, 22)
    ctx.fillStyle = '#8faeff'
    ctx.font = '11px monospace'
    ctx.fillText('main*  ✓ TS 0 errors   WebGL 60fps   UTF-8', 12, canvas.height - 7)

    texture.needsUpdate = true
  }

  update(0)
  return { texture, update }
}

function createTerminalTexture(): { texture: CanvasTexture; update: (tick: number) => void } {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 384
  const ctx = canvas.getContext('2d')!
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  const logs = [
    ['$ whoami', '#8faeff'],
    ['ghalib-kamal (CS & DS)', '#e2e8f0'],
    ['$ git status', '#8faeff'],
    ['On branch main', '#94a3b8'],
    ['✓ 15 projects shipped', '#4ade80'],
    ['$ npm run dev', '#8faeff'],
    ['VITE v6.0 ready in 142ms', '#c0aaff'],
    ['➜ Local: :5173', '#fbbf24'],
    ['✓ Three.js shader active', '#4ade80'],
    ['✓ Galaxy particles: 2400', '#4ade80'],
  ]

  const update = (tick: number) => {
    ctx.fillStyle = '#090d18'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = '#13192b'
    ctx.fillRect(0, 0, canvas.width, 24)
    ctx.fillStyle = '#94a3b8'
    ctx.font = '11px monospace'
    ctx.fillText('TERMINAL // zsh', 12, 16)

    ctx.font = '12px monospace'
    logs.forEach(([text, color], idx) => {
      ctx.fillStyle = color
      ctx.fillText(text, 14, 52 + idx * 24)
    })

    // Animated audio/CPU bars at bottom
    ctx.fillStyle = '#64748b'
    ctx.fillText('SYS // GPU LOAD', 14, 312)
    for (let i = 0; i < 12; i++) {
      const h = 10 + Math.abs(Math.sin(tick * 2.5 + i * 0.7)) * 28
      ctx.fillStyle = i % 2 === 0 ? '#7298ff' : '#c0aaff'
      ctx.fillRect(14 + i * 19, 360 - h, 12, h)
    }

    texture.needsUpdate = true
  }

  update(0)
  return { texture, update }
}

export function HeroScene({ dark = true, cameraMode = 'desk' }: HeroSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const modeRef = useRef<'desk' | 'galaxy'>(cameraMode)
  const darkRef = useRef<boolean>(dark)

  useEffect(() => {
    modeRef.current = cameraMode
  }, [cameraMode])

  useEffect(() => {
    darkRef.current = dark
  }, [dark])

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
    const camera = new PerspectiveCamera(38, 1, 0.1, 120)
    camera.position.set(2.95, 1.85, 3.15)
    camera.lookAt(0, 0.36, 0)

    // Lighting
    const ambient = new AmbientLight(0x8faeff, 0.55)
    scene.add(ambient)

    const hemi = new HemisphereLight(0x9fb8ff, 0x101322, 0.7)
    scene.add(hemi)

    const screenGlow = new PointLight(0x6e9bff, 3.4, 7)
    screenGlow.position.set(0, 0.95, 0.15)
    scene.add(screenGlow)

    const violetRim = new PointLight(0xc084fc, 2.8, 8)
    violetRim.position.set(-2.2, 1.8, -1.6)
    scene.add(violetRim)

    const warmLamp = new PointLight(0xffb86c, 1.6, 5)
    warmLamp.position.set(1.8, 1.4, -0.4)
    scene.add(warmLamp)

    const keyDir = new DirectionalLight(0xdbeafe, 0.85)
    keyDir.position.set(2.5, 4, 3)
    scene.add(keyDir)

    // 1. 4-Arm Rotating Spiral Galaxy (Warm Core → Violet & Blue Outer Arms)
    const starTexture = createStarTexture()
    const galaxyGroup = new Group()
    galaxyGroup.rotation.set(0.28, 0.0, -0.08)
    galaxyGroup.position.set(0, 0.35, -1.35)
    scene.add(galaxyGroup)

    const galaxyCount = 3200
    const galaxyPositions = new Float32Array(galaxyCount * 3)
    const galaxyColors = new Float32Array(galaxyCount * 3)
    const coreWarm = new Color('#ffe2a8')
    const midAmber = new Color('#ff9e64')
    const armViolet = new Color('#a855f7')
    const armBlue = new Color('#60a5fa')

    for (let i = 0; i < galaxyCount; i++) {
      const i3 = i * 3
      const isDeepStar = i > galaxyCount * 0.82
      if (isDeepStar) {
        const radius = 6.5 + Math.random() * 14
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        galaxyPositions[i3] = radius * Math.sin(phi) * Math.cos(theta)
        galaxyPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        galaxyPositions[i3 + 2] = radius * Math.cos(phi) - 2
        const c = armBlue.clone().lerp(armViolet, Math.random())
        galaxyColors[i3] = c.r
        galaxyColors[i3 + 1] = c.g
        galaxyColors[i3 + 2] = c.b
      } else {
        const branches = 4
        const radius = Math.pow(Math.random(), 1.3) * 7.8
        const branchAngle = ((i % branches) / branches) * Math.PI * 2
        const spinAngle = radius * 0.92
        const spread = 0.16 + radius * 0.095
        const scatterX = (Math.random() - 0.5) * spread * 2
        const scatterY = (Math.random() - 0.5) * (0.28 + radius * 0.04)
        const scatterZ = (Math.random() - 0.5) * spread * 2

        galaxyPositions[i3] = Math.cos(branchAngle + spinAngle) * radius + scatterX
        galaxyPositions[i3 + 1] = scatterY
        galaxyPositions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + scatterZ

        const t = Math.min(1, radius / 6.2)
        const outerColor = i % 2 === 0 ? armViolet : armBlue
        const mixed =
          t < 0.25
            ? coreWarm.clone().lerp(midAmber, t / 0.25)
            : midAmber.clone().lerp(outerColor, (t - 0.25) / 0.75)

        galaxyColors[i3] = mixed.r
        galaxyColors[i3 + 1] = mixed.g
        galaxyColors[i3 + 2] = mixed.b
      }
    }

    const galaxyGeom = new BufferGeometry()
    galaxyGeom.setAttribute('position', new BufferAttribute(galaxyPositions, 3))
    galaxyGeom.setAttribute('color', new BufferAttribute(galaxyColors, 3))
    const galaxyMat = new PointsMaterial({
      size: 0.16,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      opacity: 0.92,
    })
    const galaxyPoints = new Points(galaxyGeom, galaxyMat)
    galaxyGroup.add(galaxyPoints)

    // Subtle cosmic orbital rings
    const orbitalRingA = new Mesh(
      new TorusGeometry(3.2, 0.008, 8, 180),
      new MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.28 }),
    )
    orbitalRingA.rotation.set(1.22, 0.18, -0.25)
    galaxyGroup.add(orbitalRingA)

    const orbitalRingB = new Mesh(
      new TorusGeometry(3.85, 0.006, 8, 180),
      new MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.22 }),
    )
    orbitalRingB.rotation.set(-1.05, -0.28, 0.36)
    galaxyGroup.add(orbitalRingB)

    // 2. Developer Desk Setup
    const workspace = new Group()
    workspace.position.set(0, -0.22, 0)
    scene.add(workspace)

    const deskMat = new MeshStandardMaterial({ color: 0x161b2a, roughness: 0.45, metalness: 0.35 })
    const trimMat = new MeshBasicMaterial({ color: 0x7aa2ff, transparent: true, opacity: 0.65 })
    const darkMetalMat = new MeshStandardMaterial({ color: 0x22283a, roughness: 0.3, metalness: 0.75 })

    // Desk top
    const deskTop = new Mesh(new BoxGeometry(2.55, 0.08, 1.25), deskMat)
    deskTop.position.set(0, 0.32, 0.08)
    workspace.add(deskTop)

    // Glowing RGB edge strip under desk
    const deskTrim = new Mesh(new BoxGeometry(2.56, 0.015, 1.26), trimMat)
    deskTrim.position.set(0, 0.28, 0.08)
    workspace.add(deskTrim)

    // Desk legs
    ;[
      [-1.12, -0.15, -0.4],
      [1.12, -0.15, -0.4],
      [-1.12, -0.15, 0.52],
      [1.12, -0.15, 0.52],
    ].forEach(([lx, ly, lz]) => {
      const leg = new Mesh(new BoxGeometry(0.06, 0.9, 0.06), darkMetalMat)
      leg.position.set(lx, ly, lz)
      workspace.add(leg)
    })

    // Desk mat
    const deskPad = new Mesh(
      new BoxGeometry(1.35, 0.01, 0.52),
      new MeshStandardMaterial({ color: 0x0f1422, roughness: 0.85 }),
    )
    deskPad.position.set(0, 0.365, 0.24)
    workspace.add(deskPad)

    // Main Monitor + Side Vertical Monitor
    const { texture: codeTex, update: updateCodeTex } = createCodeScreenTexture()
    const { texture: termTex, update: updateTermTex } = createTerminalTexture()

    // Main Monitor
    const mainMonitorGroup = new Group()
    mainMonitorGroup.position.set(0.06, 0.88, -0.28)
    workspace.add(mainMonitorGroup)

    const monitorStandNeck = new Mesh(new BoxGeometry(0.08, 0.36, 0.05), darkMetalMat)
    monitorStandNeck.position.set(0, -0.34, -0.05)
    mainMonitorGroup.add(monitorStandNeck)

    const monitorStandBase = new Mesh(new BoxGeometry(0.42, 0.02, 0.24), darkMetalMat)
    monitorStandBase.position.set(0, -0.51, 0)
    mainMonitorGroup.add(monitorStandBase)

    const monitorBezel = new Mesh(new BoxGeometry(1.36, 0.82, 0.045), darkMetalMat)
    mainMonitorGroup.add(monitorBezel)

    const mainScreen = new Mesh(
      new PlaneGeometry(1.28, 0.74),
      new MeshBasicMaterial({ map: codeTex, side: DoubleSide }),
    )
    mainScreen.position.z = 0.025
    mainMonitorGroup.add(mainScreen)

    // Side Vertical Monitor
    const sideMonitorGroup = new Group()
    sideMonitorGroup.position.set(-0.88, 0.86, -0.1)
    sideMonitorGroup.rotation.y = 0.44
    workspace.add(sideMonitorGroup)

    const sideBezel = new Mesh(new BoxGeometry(0.48, 0.76, 0.04), darkMetalMat)
    sideMonitorGroup.add(sideBezel)

    const sideScreen = new Mesh(
      new PlaneGeometry(0.43, 0.7),
      new MeshBasicMaterial({ map: termTex, side: DoubleSide }),
    )
    sideScreen.position.z = 0.022
    sideMonitorGroup.add(sideScreen)

    // Mechanical Keyboard
    const keyboard = new Mesh(
      new BoxGeometry(0.56, 0.024, 0.2),
      new MeshStandardMaterial({ color: 0x1e2436, roughness: 0.4, metalness: 0.4 }),
    )
    keyboard.position.set(0, 0.382, 0.22)
    keyboard.rotation.x = 0.05
    workspace.add(keyboard)

    const keyGlow = new Mesh(
      new PlaneGeometry(0.51, 0.15),
      new MeshBasicMaterial({ color: 0x8faeff, transparent: true, opacity: 0.45 }),
    )
    keyGlow.position.set(0, 0.396, 0.22)
    keyGlow.rotation.x = -Math.PI / 2 + 0.05
    workspace.add(keyGlow)

    // Wireless Mouse
    const mouse = new Mesh(
      new BoxGeometry(0.08, 0.03, 0.12),
      new MeshStandardMaterial({ color: 0x262e45, roughness: 0.35 }),
    )
    mouse.position.set(0.44, 0.382, 0.24)
    workspace.add(mouse)

    // Coffee Mug + Steam Particles
    const mug = new Mesh(
      new CylinderGeometry(0.06, 0.052, 0.13, 18),
      new MeshStandardMaterial({ color: 0xc0aaff, roughness: 0.3, metalness: 0.2 }),
    )
    mug.position.set(0.86, 0.425, 0.18)
    workspace.add(mug)

    const steamGroup = new Group()
    steamGroup.position.set(0.86, 0.52, 0.18)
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

    // 3. Stylized Coding Developer Character
    const devGroup = new Group()
    devGroup.position.set(0, 0.12, 0.72)
    workspace.add(devGroup)

    // Ergonomic low-back chair (keeps head, shoulders, arms & keyboard clearly visible)
    const chairSeat = new Mesh(
      new BoxGeometry(0.56, 0.08, 0.52),
      new MeshStandardMaterial({ color: 0x171c2b, roughness: 0.7 }),
    )
    chairSeat.position.set(0, 0.05, 0.05)
    devGroup.add(chairSeat)

    const chairBack = new Mesh(
      new BoxGeometry(0.46, 0.34, 0.07),
      new MeshStandardMaterial({ color: 0x191f30, roughness: 0.65 }),
    )
    chairBack.position.set(0, 0.24, 0.28)
    chairBack.rotation.x = -0.1
    devGroup.add(chairBack)

    const chairAccent = new Mesh(
      new BoxGeometry(0.28, 0.025, 0.08),
      new MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.65 }),
    )
    chairAccent.position.set(0, 0.37, 0.27)
    devGroup.add(chairAccent)

    // Developer Torso (Hoodie)
    const hoodieMat = new MeshStandardMaterial({ color: 0x2a3554, roughness: 0.75, metalness: 0.08 })
    const skinMat = new MeshStandardMaterial({ color: 0xd9a17c, roughness: 0.6 })
    const hairMat = new MeshStandardMaterial({ color: 0x161822, roughness: 0.85 })
    const headphoneMat = new MeshStandardMaterial({ color: 0x121624, roughness: 0.3, metalness: 0.6 })

    const torsoGroup = new Group()
    torsoGroup.position.set(0, 0.38, 0.02)
    torsoGroup.rotation.x = -0.14 // Leaning slightly toward monitors
    devGroup.add(torsoGroup)

    const torso = new Mesh(new CylinderGeometry(0.2, 0.24, 0.48, 16), hoodieMat)
    torsoGroup.add(torso)

    const hoodCollar = new Mesh(new TorusGeometry(0.17, 0.045, 10, 24), hoodieMat)
    hoodCollar.rotation.x = Math.PI / 2 - 0.15
    hoodCollar.position.set(0, 0.23, -0.02)
    torsoGroup.add(hoodCollar)

    // Head + Hair + Headphones
    const headGroup = new Group()
    headGroup.position.set(0, 0.41, -0.02)
    torsoGroup.add(headGroup)

    const head = new Mesh(new SphereGeometry(0.165, 20, 20), skinMat)
    headGroup.add(head)

    const hair = new Mesh(new SphereGeometry(0.172, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat)
    hair.rotation.x = -0.22
    hair.position.set(0, 0.015, 0.01)
    headGroup.add(hair)

    // Headphones band & glowing earcups
    const band = new Mesh(new TorusGeometry(0.18, 0.018, 8, 24, Math.PI), headphoneMat)
    band.position.y = 0.02
    headGroup.add(band)

    ;[-1, 1].forEach((side) => {
      const cup = new Mesh(new CylinderGeometry(0.055, 0.055, 0.036, 16), headphoneMat)
      cup.rotation.z = Math.PI / 2
      cup.position.set(side * 0.175, 0, 0)
      headGroup.add(cup)

      const ring = new Mesh(
        new TorusGeometry(0.036, 0.006, 8, 20),
        new MeshBasicMaterial({ color: side === -1 ? 0x7aa2ff : 0xc084fc }),
      )
      ring.rotation.y = Math.PI / 2
      ring.position.set(side * 0.195, 0, 0)
      headGroup.add(ring)
    })

    // Arms & Typing Hands
    const leftArmGroup = new Group()
    leftArmGroup.position.set(-0.23, 0.16, 0.02)
    torsoGroup.add(leftArmGroup)
    const leftUpper = new Mesh(new CylinderGeometry(0.052, 0.045, 0.28, 12), hoodieMat)
    leftUpper.rotation.set(0.85, 0, -0.2)
    leftUpper.position.set(0.03, -0.1, -0.1)
    leftArmGroup.add(leftUpper)
    const leftHand = new Mesh(new SphereGeometry(0.042, 12, 12), skinMat)
    leftHand.position.set(0.09, -0.16, -0.28)
    leftArmGroup.add(leftHand)

    const rightArmGroup = new Group()
    rightArmGroup.position.set(0.23, 0.16, 0.02)
    torsoGroup.add(rightArmGroup)
    const rightUpper = new Mesh(new CylinderGeometry(0.052, 0.045, 0.28, 12), hoodieMat)
    rightUpper.rotation.set(0.85, 0, 0.2)
    rightUpper.position.set(-0.03, -0.1, -0.1)
    rightArmGroup.add(rightUpper)
    const rightHand = new Mesh(new SphereGeometry(0.042, 12, 12), skinMat)
    rightHand.position.set(-0.09, -0.16, -0.28)
    rightArmGroup.add(rightHand)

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
    let pointerX = 0
    let pointerY = 0

    const draw = (time: number) => {
      frameId = 0
      if (disposed || !visible || document.hidden) return
      if (time - lastFrame >= 16) {
        const dt = Math.min(0.05, lastFrame ? (time - lastFrame) / 1000 : 0.016)
        elapsed += dt
        lastFrame = time

        // Update live monitor textures ~6fps for crisp performance
        if (elapsed - lastScreenUpdate > 0.18) {
          updateCodeTex(elapsed)
          updateTermTex(elapsed)
          lastScreenUpdate = elapsed
        }

        // Galaxy slow rotation & orbital rings
        galaxyPoints.rotation.y += dt * 0.045
        orbitalRingA.rotation.z += dt * 0.08
        orbitalRingB.rotation.z -= dt * 0.06
        galaxyMat.opacity = darkRef.current ? 0.9 : 0.45

        // Developer typing & focus animation (clear visible hand & forearm motion)
        leftArmGroup.rotation.x = Math.sin(elapsed * 16) * 0.14
        leftArmGroup.rotation.z = Math.sin(elapsed * 8) * 0.04
        rightArmGroup.rotation.x = Math.cos(elapsed * 17.5) * 0.14
        rightArmGroup.rotation.z = Math.cos(elapsed * 9) * 0.04
        ;(keyGlow.material as MeshBasicMaterial).opacity = 0.35 + Math.abs(Math.sin(elapsed * 11)) * 0.28
        headGroup.rotation.y = Math.sin(elapsed * 0.75) * 0.12
        headGroup.rotation.x = Math.sin(elapsed * 1.4) * 0.04 - 0.06
        torsoGroup.position.y = 0.38 + Math.sin(elapsed * 2.1) * 0.008

        // Coffee steam rising
        steamDots.forEach((dot, idx) => {
          const cycle = (elapsed * 0.55 + idx * 0.25) % 1
          dot.position.y = cycle * 0.24
          dot.position.x = Math.sin(elapsed * 2 + idx) * 0.018
          ;(dot.material as MeshBasicMaterial).opacity = (1 - cycle) * 0.35
        })

        // Smooth camera target: ~42° side angle for 'desk' mode, wider sweep for 'galaxy' mode
        const isGalaxy = modeRef.current === 'galaxy'
        const targetX = (isGalaxy ? 3.85 : 2.95) + pointerX * 0.6
        const targetY = (isGalaxy ? 2.55 : 1.85) - pointerY * 0.38
        const targetZ = isGalaxy ? 5.65 : 3.15
        camera.position.x += (targetX - camera.position.x) * 0.05
        camera.position.y += (targetY - camera.position.y) * 0.05
        camera.position.z += (targetZ - camera.position.z) * 0.05
        camera.lookAt(0, 0.36, 0)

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
        if (object instanceof Mesh || object instanceof Points) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      starTexture.dispose()
      codeTex.dispose()
      termTex.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="hero-scene" />
}
