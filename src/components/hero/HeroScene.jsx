import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import site from '../../config/site'

/* Layout of the five floating photographs: x, y, z, rotation, scale.
   Tuned so the type sits in a clear pocket at the center. */
const SLOTS = [
  { pos: [-4.4, 1.4, -2.5], rot: [0.04, 0.28, -0.05], scale: 1.15 },
  { pos: [4.3, 1.8, -3.2], rot: [-0.03, -0.32, 0.06], scale: 1.3 },
  { pos: [-3.4, -2.1, -1.6], rot: [0.05, 0.22, 0.04], scale: 0.95 },
  { pos: [3.6, -1.9, -1.2], rot: [-0.04, -0.24, -0.05], scale: 1.0 },
  { pos: [0.2, 2.9, -4.6], rot: [0.02, 0.05, 0.02], scale: 1.2 },
]

function FloatingPhoto({ url, slot, index, reducedMotion }) {
  const ref = useRef()
  const texture = useTexture(url)
  texture.colorSpace = THREE.SRGBColorSpace

  useFrame(({ clock }) => {
    if (reducedMotion || !ref.current) return
    const t = clock.getElapsedTime()
    // Gentle, out-of-phase drift — like prints suspended on invisible threads
    ref.current.position.y = slot.pos[1] + Math.sin(t * 0.4 + index * 1.7) * 0.16
    ref.current.rotation.z = slot.rot[2] + Math.sin(t * 0.3 + index) * 0.02
  })

  return (
    <group ref={ref} position={slot.pos} rotation={slot.rot} scale={slot.scale}>
      {/* photo */}
      <mesh>
        <planeGeometry args={[1.6, 2]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* ivory print border behind, like a physical photograph */}
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[1.74, 2.14]} />
        <meshBasicMaterial color="#ece5d8" toneMapped={false} />
      </mesh>
    </group>
  )
}

/** Champagne light-leak particles drifting upward. */
function Particles({ reducedMotion }) {
  const ref = useRef()
  const COUNT = 140
  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9
      arr[i * 3 + 2] = -1 - Math.random() * 5
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (reducedMotion || !ref.current) return
    ref.current.rotation.y = clock.getElapsedTime() * 0.015
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.1) * 0.3
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#c6a15b"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/** Parent group eases toward the pointer — the parallax "breath" of the hero. */
function ParallaxRig({ children, reducedMotion }) {
  const ref = useRef()
  useFrame(({ pointer }) => {
    if (!ref.current) return
    const tx = reducedMotion ? 0 : pointer.x * 0.55
    const ty = reducedMotion ? 0 : pointer.y * 0.35
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, tx * 0.12, 0.045)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -ty * 0.08, 0.045)
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, tx, 0.045)
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, ty, 0.045)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene({ reducedMotion }) {
  return (
    <Canvas
      className="hero__canvas-el"
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      dpr={[1, 1.75]} /* clamp pixel ratio: crisp on retina, kind to GPUs */
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ParallaxRig reducedMotion={reducedMotion}>
          {site.hero.floatingImages.map((url, i) => (
            <FloatingPhoto key={url} url={url} slot={SLOTS[i % SLOTS.length]} index={i} reducedMotion={reducedMotion} />
          ))}
          <Particles reducedMotion={reducedMotion} />
        </ParallaxRig>
      </Suspense>
      <fog attach="fog" args={['#15120f', 8, 15]} />
    </Canvas>
  )
}
