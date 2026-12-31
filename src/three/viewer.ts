import { Group, PerspectiveCamera, Scene } from 'three'
import type { Hero, ModelName } from '../data/categories'
import { createRenderer, dispose, fit, governor, loadModel, loop, studio, tint } from './core'

const REST: Record<ModelName, [ry: number, rx: number, scale: number]> = {
  iphone: [Math.PI + 0.5, 0.06, 4.7], galaxy: [Math.PI + 0.5, 0.06, 4.8], pixel: [Math.PI + 0.5, 0.06, 4.7], fold: [-0.3, 0.1, 4.4], macbook: [-0.45, 0.2, 5], ipad: [-0.45, 0.06, 4.4],
  airpods: [-0.3, 0.18, 4], watch: [-0.6, 0.08, 3.9], ps5: [0.62, 0.06, 4.8], dualsense: [0.25, -0.2, 4], tv: [-0.4, 0.05, 6],
}
/** Drag-to-turn product viewer for category pages. */
export function createViewer(canvas: HTMLCanvasElement, first: Hero, onReady: () => void) {
  const el = canvas.parentElement!, r = createRenderer(canvas), scene = new Scene(), cam = new PerspectiveCamera(30, 1, 0.1, 50)
  cam.position.z = 11; studio(scene, r)
  let cur: Group | null = null, name: ModelName | null = null, spin = 0, vel = 0, tilt = 0, enter = 0, drag = false, lx = 0, ly = 0, dead = false, job = 0
  const show = async (h: Hero) => {
    if (h.model === name && cur) { tint(cur, h.tint); vel += 2.2; return }
    const id = ++job, g = await loadModel(h.model)
    if (dead || id !== job) return
    if (cur) scene.remove(cur)
    tint(g, h.tint); scene.add(g); cur = g; name = h.model; enter = 0; spin = 0; onReady()
  }
  show(first).catch(() => {})
  const down = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId) }
  const move = (e: PointerEvent) => { if (!drag) return; vel = (e.clientX - lx) * 0.35; tilt = Math.max(-0.5, Math.min(0.5, tilt + (e.clientY - ly) * 0.004)); lx = e.clientX; ly = e.clientY }
  const up = () => { drag = false }
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)
  const ro = new ResizeObserver(() => fit(r, cam, el)); ro.observe(el)
  const pace = governor(r, () => fit(r, cam, el))
  const stop = loop(el, (t, dt) => {
    if (cur && name) {
      enter = Math.min(1, enter + dt / 1.4); const e = 1 - Math.pow(1 - enter, 3), [ry, rx, sc] = REST[name]
      spin += vel * dt; vel *= Math.exp(-dt * 2.6); if (!drag) tilt *= Math.exp(-dt * 1.5)
      cur.rotation.set(rx + tilt, ry + spin + Math.sin(t * 0.4) * 0.22 + (1 - e) * 1.6, 0)
      cur.position.y = Math.sin(t * 0.8) * 0.06
      cur.scale.setScalar(sc * (0.88 + 0.12 * e) * Math.min(1, cam.aspect * (sc > 4.9 ? 0.86 : 1.15)))
    }
    r.render(scene, cam); pace(dt)
  })
  return { show, nudge: (d: number) => { vel += d * 2.4 }, destroy() { dead = true; stop(); ro.disconnect(); dispose(scene, r) } }
}
