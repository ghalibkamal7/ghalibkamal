import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  DirectionalLight,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  TorusKnotGeometry,
  WebGLRenderer,
} from 'three'

export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch (error) {
      host.dataset.sceneState = 'fallback'
      console.error('Unable to initialize the portfolio hero WebGL scene.', error)
      return
    }

    const scene = new Scene()
    const camera = new PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0, 7.4)

    const sculpture = new Group()
    scene.add(sculpture)

    const core = new Mesh(
      new IcosahedronGeometry(1.12, 4),
      new MeshPhysicalMaterial({
        color: '#c8f17d',
        roughness: 0.24,
        metalness: 0.28,
        clearcoat: 0.9,
        clearcoatRoughness: 0.2,
        emissive: '#223019',
        emissiveIntensity: 0.22,
      }),
    )
    sculpture.add(core)

    const knot = new Mesh(
      new TorusKnotGeometry(0.74, 0.035, 180, 12, 2, 3),
      new MeshPhysicalMaterial({ color: '#efe4cc', roughness: 0.22, metalness: 0.72 }),
    )
    sculpture.add(knot)

    const orbitA = new Mesh(
      new TorusGeometry(1.72, 0.009, 6, 180),
      new MeshBasicMaterial({ color: '#d9c6a2', transparent: true, opacity: 0.58 }),
    )
    orbitA.rotation.set(0.8, -0.25, -0.4)
    sculpture.add(orbitA)

    const orbitB = new Mesh(
      new TorusGeometry(2.02, 0.006, 6, 180),
      new MeshBasicMaterial({ color: '#f07b60', transparent: true, opacity: 0.72 }),
    )
    orbitB.rotation.set(-0.7, 0.5, 0.7)
    sculpture.add(orbitB)

    const starPositions = new Float32Array(180 * 3)
    for (let index = 0; index < 180; index += 1) {
      const y = 1 - (index / 179) * 2
      const radius = Math.sqrt(1 - y * y)
      const angle = Math.PI * (3 - Math.sqrt(5)) * index
      const distance = 2.25 + ((index * 17) % 13) / 100
      starPositions[index * 3] = Math.cos(angle) * radius * distance
      starPositions[index * 3 + 1] = y * distance
      starPositions[index * 3 + 2] = Math.sin(angle) * radius * distance
    }
    const starGeometry = new BufferGeometry()
    starGeometry.setAttribute('position', new BufferAttribute(starPositions, 3))
    const stars = new Points(
      starGeometry,
      new PointsMaterial({ color: '#f1e8d8', size: 0.022, transparent: true, opacity: 0.62, sizeAttenuation: true }),
    )
    scene.add(stars)

    scene.add(new AmbientLight('#dbe4dc', 1.25))
    const keyLight = new DirectionalLight('#f3f0dc', 3.2)
    keyLight.position.set(3, 4, 5)
    scene.add(keyLight)
    const fillLight = new PointLight('#f07b60', 34, 18)
    fillLight.position.set(-3, -1, 3)
    scene.add(fillLight)
    const rimLight = new PointLight('#b5ed75', 28, 16)
    rimLight.position.set(2, 2, -3)
    scene.add(rimLight)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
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
    let pointerX = 0
    let pointerY = 0

    const draw = (time: number) => {
      frameId = 0
      if (disposed || !visible || document.hidden) return
      if (time - lastFrame >= 33) {
        sculpture.rotation.y += 0.0028
        knot.rotation.x += 0.002
        stars.rotation.y -= 0.00035
        sculpture.rotation.x += (pointerY * 0.12 - sculpture.rotation.x) * 0.025
        sculpture.rotation.z += (pointerX * 0.12 - sculpture.rotation.z) * 0.025
        renderer.render(scene, camera)
        lastFrame = time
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
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="hero-scene" />
}
