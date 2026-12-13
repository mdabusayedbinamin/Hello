import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Starfield() {
  const mount = useRef(null)
  useEffect(() => {
    const host = mount.current
    if (!host) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(65, host.clientWidth / host.clientHeight, 0.1, 1000)
    camera.position.z = 32
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)
    const count = 850
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 95
      positions[i * 3 + 1] = (Math.random() - .5) * 65
      positions[i * 3 + 2] = (Math.random() - .5) * 65
      sizes[i] = Math.random()
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ color: 0xf6d9e8, size: .12, transparent: true, opacity: .8, sizeAttenuation: true })
    const stars = new THREE.Points(geometry, material)
    scene.add(stars)
    let frame
    const animate = () => {
      frame = requestAnimationFrame(animate)
      stars.rotation.y += .00022
      stars.rotation.x += .00008
      renderer.render(scene, camera)
    }
    animate()
    const resize = () => {
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); renderer.dispose(); geometry.dispose(); material.dispose(); host.removeChild(renderer.domElement) }
  }, [])
  return <div className="starfield" ref={mount} aria-hidden="true" />
}
