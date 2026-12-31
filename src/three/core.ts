import {
  ACESFilmicToneMapping, Box3, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene,
  SRGBColorSpace, Vector3, WebGLRenderer, DirectionalLight,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import type { ModelName } from '../data/categories'

export function createRenderer(canvas: HTMLCanvasElement, maxDpr = 1.75) {
  const r = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.outputColorSpace = SRGBColorSpace
  r.toneMapping = ACESFilmicToneMapping
  r.toneMappingExposure = 1.15
  r.setPixelRatio(Math.min(devicePixelRatio, maxDpr))
  return r
}

/** A dark studio with tall soft boxes, drawn into an environment map. No HDR download. */
export function studio(scene: Scene, r: WebGLRenderer, warm = '#ffd49a', cool = '#cfe0ff') {
  const env = new Scene()
  env.background = new Color('#0b0b0e')
  const box = (x: number, y: number, z: number, w: number, h: number, c: string, k: number) => {
    // stacked planes give the light a soft edge
    for (let i = 0; i < 4; i++) {
      const m = new Mesh(new PlaneGeometry(w * (1 - i * 0.22), h * (1 - i * 0.12)), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k * (i + 1) * 0.4), side: DoubleSide }))
      m.position.set(x, y, z).multiplyScalar(1 - i * 0.01); m.lookAt(0, 0, 0); env.add(m)
    }
  }
  box(-7, 2, 4, 2.4, 11, cool, 6); box(7, 1, 3, 1.6, 11, warm, 7); box(0, 9, 1, 9, 4, '#ffffff', 4)
  box(-5, 3, -7, 3, 9, warm, 4); box(6, 2, -6, 3, 9, cool, 4); box(1, -8, 3, 9, 3, '#3a3a44', 1); box(1, 3, 10, 5, 3, '#ffffff', 1.1)
  const p = new PMREMGenerator(r)
  scene.environment = p.fromScene(env, 0.025).texture
  p.dispose()
  const key = new DirectionalLight('#fff3df', 1.1); key.position.set(3, 5, 6); scene.add(key)
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const cache = new Map<string, Promise<Group>>()
/** Loads a model centred on the origin with its longest side scaled to 1. */
export function loadModel(name: ModelName): Promise<Group> {
  let p = cache.get(name)
  if (!p) {
    p = loader.loadAsync(`/models/${name}.glb`).then((g) => {
      const box = new Box3().setFromObject(g.scene), size = box.getSize(new Vector3()), c = box.getCenter(new Vector3())
      g.scene.position.sub(c)
      const holder = new Group(); holder.add(g.scene); holder.scale.setScalar(1 / Math.max(size.x, size.y, size.z))
      const out = new Group(); out.add(holder)
      return out
    })
    p.catch(() => cache.delete(name))
    cache.set(name, p)
  }
  return p.then((g) => {
    const copy = g.clone(true)
    copy.traverse((o) => { if (o instanceof Mesh) o.material = (o.material as MeshStandardMaterial).clone() })
    return copy
  })
}
const BODY = /^(ipbody|ipglass|gxbody|gxglass|pxbody|pxglass|mb#|mbpad|wc#)/
export function tint(g: Group, hex?: string) {
  if (!hex) return
  g.traverse((o) => { if (o instanceof Mesh) { const m = o.material as MeshStandardMaterial; if (BODY.test(m.name)) m.color.set(hex) } })
}
export function dispose(scene: Scene, r: WebGLRenderer) {
  scene.traverse((o) => { if (o instanceof Mesh) (o.material as MeshStandardMaterial).dispose() })
  scene.environment?.dispose(); r.dispose(); r.forceContextLoss()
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
