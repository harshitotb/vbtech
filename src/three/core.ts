import { Mesh, PerspectiveCamera, SRGBColorSpace, Scene, WebGLRenderer, ACESFilmicToneMapping, type Material } from 'three'

export function createRenderer(canvas: HTMLCanvasElement, maxDpr = 1.75) {
  const r = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.outputColorSpace = SRGBColorSpace
  r.toneMapping = ACESFilmicToneMapping
  r.toneMappingExposure = 1.15
  r.setPixelRatio(Math.min(devicePixelRatio, maxDpr))
  return r
}

export function dispose(scene: Scene, r: WebGLRenderer) {
  scene.traverse((o) => { if (o instanceof Mesh) (o.material as Material).dispose() })
  r.dispose(); r.forceContextLoss()
}
export function fit(r: WebGLRenderer, cam: PerspectiveCamera, el: HTMLElement) {
  const w = el.clientWidth, h = el.clientHeight
  if (!w || !h) return
  r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix()
}
/** Lowers the resolution once if frames are arriving slowly. */
export function governor(r: WebGLRenderer, refit: () => void) {
  let n = 0, sum = 0, done = false
  return (dt: number) => {
    if (done || ++n < 30) return // ignore loading hitches
    sum += dt
    if (n === 110) { if (sum / 80 > 0.026) { done = true; r.setPixelRatio(Math.min(1, r.getPixelRatio() * 0.6)); refit() } n = 30; sum = 0 }
  }
}
/** Render loop that sleeps while the canvas is off screen or the tab is hidden. */
export function loop(el: HTMLElement, tick: (t: number, dt: number) => void) {
  let id = 0, seen = false, last = 0
  const run = (now: number) => { id = requestAnimationFrame(run); const dt = Math.min(0.05, (now - last) / 1000); last = now; tick(now / 1000, dt) }
  const sync = () => { const on = seen && !document.hidden; if (on && !id) { last = performance.now(); id = requestAnimationFrame(run) } else if (!on && id) { cancelAnimationFrame(id); id = 0 } }
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; sync() })
  io.observe(el); document.addEventListener('visibilitychange', sync)
  return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); cancelAnimationFrame(id) }
}
