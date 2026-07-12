import { useEffect, useRef } from 'react'
// NOTE: three.js is imported dynamically inside init() so devices that never
// enable the effect (touch / low-power / reduced motion) never download it.

/* ============================================================================
   <DistortionImage/>
   A photograph that feels alive: on hover, a liquid ripple + subtle RGB
   split radiates from the pointer, easing back when it leaves.

   Built for a photo-heavy site:
   - A real <img> always renders underneath (SEO alt text, lazy loading,
     and the graceful fallback if WebGL is unavailable).
   - The WebGL layer initializes only when the element nears the viewport.
   - The render loop runs ONLY while the hover effect is animating —
     idle images cost zero GPU time.
   - Pass enabled={false} (touch / low-power / reduced motion) to skip
     WebGL entirely: you just get the optimized <img>.
   ========================================================================== */

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uHover;      // 0 → idle, 1 → fully hovered
  uniform float uTime;
  uniform vec2 uMouse;       // pointer position in UV space
  uniform vec2 uCover;       // cover-fit scale (CSS object-fit: cover in shader)

  void main() {
    // cover-fit the texture to the plane
    vec2 uv = (vUv - 0.5) * uCover + 0.5;

    // liquid ripple radiating from the pointer
    float dist = distance(vUv, uMouse);
    float ripple = sin(dist * 22.0 - uTime * 3.5) * 0.012 * uHover * smoothstep(0.55, 0.0, dist);
    vec2 dir = normalize(vUv - uMouse + 0.0001);
    vec2 offset = dir * ripple;

    // gentle zoom while hovered
    vec2 zoomed = (uv - 0.5) * (1.0 - uHover * 0.045) + 0.5;

    // chromatic split along the ripple
    float split = 0.0035 * uHover;
    float r = texture2D(uMap, zoomed + offset + vec2(split, 0.0)).r;
    float g = texture2D(uMap, zoomed + offset).g;
    float b = texture2D(uMap, zoomed + offset - vec2(split, 0.0)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`

export default function DistortionImage({ src, alt = '', enabled = true, className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined

    let renderer, scene, camera, material, raf, resizeObserver
    let hover = 0
    let hoverTarget = 0
    let running = false
    let disposed = false
    let start

    const init = async () => {
      const THREE = await import('three')
      if (disposed) return
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true })
      } catch {
        return // WebGL unavailable → the <img> underneath simply stays visible
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))

      scene = new THREE.Scene()
      camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10)
      camera.position.z = 1

      material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uMap: { value: null },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uCover: { value: new THREE.Vector2(1, 1) },
        },
      })
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material))

      new THREE.TextureLoader()
        .setCrossOrigin('anonymous')
        .load(src, (tex) => {
          if (disposed) { tex.dispose(); return }
          tex.colorSpace = THREE.SRGBColorSpace
          tex.minFilter = THREE.LinearFilter
          material.uniforms.uMap.value = tex
          fit(tex)
          canvas.style.opacity = 1 // reveal WebGL layer over the <img>
          renderOnce()
        })

      const fit = (tex) => {
        const { width, height } = wrap.getBoundingClientRect()
        if (!width || !height) return
        renderer.setSize(width, height, false)
        if (tex?.image) {
          const planeAspect = width / height
          const imgAspect = tex.image.width / tex.image.height
          // object-fit: cover
          material.uniforms.uCover.value.set(
            planeAspect > imgAspect ? 1 : planeAspect / imgAspect,
            planeAspect > imgAspect ? imgAspect / planeAspect : 1
          )
        }
      }

      resizeObserver = new ResizeObserver(() => fit(material.uniforms.uMap.value))
      resizeObserver.observe(wrap)

      const renderOnce = () => renderer.render(scene, camera)

      const loop = (t) => {
        if (disposed) return
        if (start === undefined) start = t
        material.uniforms.uTime.value = (t - start) / 1000
        hover += (hoverTarget - hover) * 0.07
        material.uniforms.uHover.value = hover
        renderOnce()
        if (Math.abs(hoverTarget - hover) < 0.001 && hoverTarget === 0) {
          running = false // effect settled → stop burning GPU
          return
        }
        raf = requestAnimationFrame(loop)
      }

      const wake = () => {
        if (!running) { running = true; raf = requestAnimationFrame(loop) }
      }

      const onEnter = () => { hoverTarget = 1; wake() }
      const onLeave = () => { hoverTarget = 0; wake() }
      const onMove = (e) => {
        const r = wrap.getBoundingClientRect()
        material.uniforms.uMouse.value.set(
          (e.clientX - r.left) / r.width,
          1 - (e.clientY - r.top) / r.height
        )
        wake()
      }

      wrap.addEventListener('pointerenter', onEnter)
      wrap.addEventListener('pointerleave', onLeave)
      wrap.addEventListener('pointermove', onMove, { passive: true })
      cleanupFns.push(() => {
        wrap.removeEventListener('pointerenter', onEnter)
        wrap.removeEventListener('pointerleave', onLeave)
        wrap.removeEventListener('pointermove', onMove)
      })
    }

    const cleanupFns = []

    // Only spin up WebGL when the image approaches the viewport
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) { init(); io.disconnect() }
      },
      { rootMargin: '200px' }
    )
    io.observe(wrap)

    return () => {
      disposed = true
      io.disconnect()
      cancelAnimationFrame(raf)
      cleanupFns.forEach((fn) => fn())
      resizeObserver?.disconnect()
      material?.uniforms.uMap.value?.dispose()
      material?.dispose()
      renderer?.dispose()
    }
  }, [src, enabled])

  return (
    <div ref={wrapRef} className={`distortion-image ${className}`} style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Real <img>: alt text for SEO/a11y, lazy loading, and the no-WebGL fallback */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {enabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, transition: 'opacity 0.4s' }}
        />
      )}
    </div>
  )
}
