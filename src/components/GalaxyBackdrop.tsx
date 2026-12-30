import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from 'three'

function createStarTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.24, 'rgba(225, 238, 255, 0.88)')
  gradient.addColorStop(0.58, 'rgba(155, 135, 255, 0.25)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function GalaxyBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const scene = new Scene()
    const camera = new PerspectiveCamera(42, 1, 0.1, 140)
    camera.position.set(0, 1.35, 10.5)
    camera.lookAt(0, 0.1, 0)

    const starTexture = createStarTexture()
    const galaxyGroup = new Group()
    galaxyGroup.rotation.set(0.32, 0, -0.1)
    galaxyGroup.position.set(0, -0.15, -1.2)
    scene.add(galaxyGroup)

    const galaxyCount = 3400
    const positions = new Float32Array(galaxyCount * 3)
    const colors = new Float32Array(galaxyCount * 3)
    const coreWarm = new Color('#ffe2a8')
    const midAmber = new Color('#ff9e64')
    const armViolet = new Color('#a855f7')
    const armBlue = new Color('#60a5fa')

    for (let i = 0; i < galaxyCount; i++) {
      const i3 = i * 3
      const isDeepStar = i > galaxyCount * 0.82
      if (isDeepStar) {
        const radius = 8 + Math.random() * 16
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i3 + 2] = radius * Math.cos(phi) - 4
        const c = armBlue.clone().lerp(armViolet, Math.random())
        colors[i3] = c.r
        colors[i3 + 1] = c.g
        colors[i3 + 2] = c.b
      } else {
        const branches = 4
        const radius = Math.pow(Math.random(), 1.28) * 8.6
        const branchAngle = ((i % branches) / branches) * Math.PI * 2
        const spinAngle = radius * 0.88
        const spread = 0.18 + radius * 0.1
        positions[i3] = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * spread * 2
        positions[i3 + 1] = (Math.random() - 0.5) * (0.28 + radius * 0.04)
        positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * spread * 2

        const t = Math.min(1, radius / 6.8)
        const outerColor = i % 2 === 0 ? armViolet : armBlue
        const mixed =
          t < 0.24
            ? coreWarm.clone().lerp(midAmber, t / 0.24)
            : midAmber.clone().lerp(outerColor, (t - 0.24) / 0.76)

        colors[i3] = mixed.r
        colors[i3 + 1] = mixed.g
        colors[i3 + 2] = mixed.b
      }
    }

    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(positions, 3))
    geom.setAttribute('color', new BufferAttribute(colors, 3))
    const mat = new PointsMaterial({
      size: 0.18,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      opacity: 0.9,
    })
    const points = new Points(geom, mat)
    galaxyGroup.add(points)

    const orbitalRingA = new Mesh(
      new TorusGeometry(4.2, 0.01, 8, 180),
      new MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.28 }),
    )
    orbitalRingA.rotation.set(1.25, 0.18, -0.22)
    galaxyGroup.add(orbitalRingA)

    const orbitalRingB = new Mesh(
      new TorusGeometry(5.1, 0.008, 8, 180),
      new MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.22 }),
    )
    orbitalRingB.rotation.set(-1.12, -0.24, 0.32)
    galaxyGroup.add(orbitalRingB)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.replaceChildren(renderer.domElement)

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

    const motionPref = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPref.matches
    let disposed = false
    let frameId = 0
    let lastTime = 0

    const draw = (time: number) => {
      frameId = 0
      if (disposed || document.hidden) return
      const dt = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 0.016)
      lastTime = time

      points.rotation.y += dt * 0.055
      orbitalRingA.rotation.z += dt * 0.08
      orbitalRingB.rotation.z -= dt * 0.06
      renderer.render(scene, camera)

      if (!reducedMotion) frameId = window.requestAnimationFrame(draw)
    }

    if (!reducedMotion) frameId = window.requestAnimationFrame(draw)

    return () => {
      disposed = true
      if (frameId) window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      geom.dispose()
      mat.dispose()
      starTexture.dispose()
      orbitalRingA.geometry.dispose()
      ;(orbitalRingA.material as MeshBasicMaterial).dispose()
      orbitalRingB.geometry.dispose()
      ;(orbitalRingB.material as MeshBasicMaterial).dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="galaxy-backdrop-host" />
}
