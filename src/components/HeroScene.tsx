import { useEffect, useRef } from 'react'
import {
  BoxGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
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
    camera.position.set(0, 0, 7)

    const sculpture = new Group()
    scene.add(sculpture)

    const frame = new Mesh(
      new IcosahedronGeometry(1.08, 1),
      new MeshBasicMaterial({ color: '#8eacff', wireframe: true, transparent: true, opacity: 0.54 }),
    )
    sculpture.add(frame)

    const knot = new Mesh(
      new TorusKnotGeometry(0.67, 0.012, 144, 6, 2, 3),
      new MeshBasicMaterial({ color: '#c0aaff', wireframe: true, transparent: true, opacity: 0.58 }),
    )
    sculpture.add(knot)

    const orbitA = new Mesh(
      new TorusGeometry(1.66, 0.006, 4, 160),
      new MeshBasicMaterial({ color: '#7da5ff', transparent: true, opacity: 0.7 }),
    )
    orbitA.rotation.set(0.82, -0.2, -0.43)
    sculpture.add(orbitA)

    const orbitB = new Mesh(
      new TorusGeometry(1.94, 0.005, 4, 160),
      new MeshBasicMaterial({ color: '#bb9cff', transparent: true, opacity: 0.68 }),
    )
    orbitB.rotation.set(-0.68, 0.47, 0.66)
    sculpture.add(orbitB)

    const markerBlue = new Mesh(
      new BoxGeometry(0.075, 0.075, 0.075),
      new MeshBasicMaterial({ color: '#a7c0ff' }),
    )
    markerBlue.position.set(1.79, 0.34, 0.22)
    sculpture.add(markerBlue)
    const markerViolet = new Mesh(
      new BoxGeometry(0.075, 0.075, 0.075),
      new MeshBasicMaterial({ color: '#c0aaff' }),
    )
    markerViolet.position.set(-1.5, -0.85, -0.28)
    sculpture.add(markerViolet)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35))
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
        sculpture.rotation.y += 0.0024
        sculpture.rotation.x += (pointerY * 0.1 - sculpture.rotation.x) * 0.02
        sculpture.rotation.z += (pointerX * 0.1 - sculpture.rotation.z) * 0.02
        knot.rotation.x += 0.0018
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
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="hero-scene" />
}
