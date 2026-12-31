import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, Mesh, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, Scene, ShaderMaterial } from 'three'
import type { ModelName } from '../data/categories'
import { createRenderer, dispose, fit, governor, loadModel, loop, studio, tint } from './core'

type Pose = [x: number, y: number, z: number, rx: number, ry: number, rz: number, scale: number]
type Item = { model: ModelName; hero: Pose; show: Pose }
/** Order must match the stations listed in sections/Showroom.tsx. */
const ITEMS: Item[] = [
  { model: 'iphone', hero: [2.15, 0, 0.6, 0.1, Math.PI + 0.62, 0.1, 4.1], show: [1.75, 0, 1, 0.04, Math.PI + 0.45, 0, 4.7] },
  { model: 'macbook', hero: [5.6, 2.15, -6, 0.25, -0.55, 0.05, 4.6], show: [2.55, -0.35, 0, 0.2, -0.5, 0, 4.2] },
  { model: 'airpods', hero: [0.35, -2.5, -1.2, 0.2, 0.5, -0.15, 1.35], show: [1.9, 0, 1, 0.16, -0.35, 0, 3.4] },
  { model: 'watch', hero: [4.65, 0.25, -0.6, 0.1, -0.6, 0.1, 1.45], show: [1.9, 0, 1, 0.08, -0.6, 0, 3.6] },
  { model: 'galaxy', hero: [0.5, 3.05, -7, -0.1, Math.PI + 0.7, 0.35, 2.5], show: [1.75, 0, 1, 0.04, Math.PI + 0.45, 0, 4.7] },
  { model: 'pixel', hero: [4.6, -2.35, -2.6, -0.3, Math.PI + 0.4, -0.3, 2.7], show: [1.75, 0, 1, 0.04, Math.PI + 0.45, 0, 4.6] },
  { model: 'ps5', hero: [10.2, -2.1, -11, 0, 0.7, -0.15, 3.9], show: [1.9, 0, 0, 0.05, 0.62, 0, 4.8] },
]
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

export function createShowroom(canvas: HTMLCanvasElement, onReady: () => void) {
  const el = canvas.parentElement!, r = createRenderer(canvas), scene = new Scene(), cam = new PerspectiveCamera(32, 1, 0.1, 60)
  cam.position.z = 12
  studio(scene, r)
  let s = 0, target = 0, px = 0, py = 0, mx = 0, my = 0, dead = false, intro = 0
  const groups: (Group | null)[] = ITEMS.map(() => null)

  // The horizon: one gold line, one silver, split like the logo.
  const line = (y: number, c: string) => {
    const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { c: { value: new Color(c) }, o: { value: 0 }, l: { value: 0.8 } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float o,l;void main(){float x=abs(u.x-.5)*2.,y=abs(u.y-.5)*2.;float w=smoothstep(o,o-.6,x);float a=(exp(-y*60.)+exp(-y*7.)*.16)*w*mix(1.,smoothstep(.44,.6,u.x),l);gl_FragColor=vec4(c*a,a);}' })
    const q = new Mesh(new PlaneGeometry(34, 3), m); q.position.set(0, y, -9); scene.add(q); return m
  }
  const lines = [line(0.32, '#e2b04a'), line(-0.32, '#b9bec9')]

  // Dust in the light
  const N = 260, pos = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 24; pos[i * 3 + 1] = (Math.random() - 0.5) * 13; pos[i * 3 + 2] = -10 + Math.random() * 15 }
  const dust = new Points(new BufferGeometry().setAttribute('position', new BufferAttribute(pos, 3)), new PointsMaterial({ size: 0.022, color: '#f3dca8', transparent: true, opacity: 0.55, depthWrite: false }))
  scene.add(dust)

  const add = (i: number) => loadModel(ITEMS[i].model).then((g) => { if (dead) return; groups[i] = g; if (i === 0) tint(g, '#4d101b'); g.visible = false; scene.add(g); r.compile(g, cam, scene) })
  void add(0).then(() => { if (!dead) onReady() }).then(async () => { for (let i = 1; i < ITEMS.length; i++) await add(i).catch(() => {}) }).catch(() => {})

  const ro = new ResizeObserver(() => fit(r, cam, el)); ro.observe(el)
  const pace = governor(r, () => fit(r, cam, el))
  const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
  addEventListener('pointermove', move, { passive: true })

  const stop = loop(el, (time, dt) => {
    s += (target - s) * (1 - Math.exp(-dt * 7)); px += (mx - px) * 0.05; py += (my - py) * 0.05
    if (groups[0]) intro = Math.min(1, intro + dt / 1.8)
    const wide = Math.min(1, cam.aspect / 1.7), rise = 1 - Math.pow(1 - intro, 3)
    lines.forEach((m) => { m.uniforms.o.value = rise * 1.5 * (1 - smooth(1.2, 2, s) * 0.55); m.uniforms.l.value = 0.8 + 0.2 * smooth(1.2, 1.8, s) })
    ITEMS.forEach((it, i) => {
      const g = groups[i]; if (!g) return
      const t = s - (i + 2), d = Math.sign(t) * smooth(0.24, 0.8, Math.abs(t)), h = 1 - smooth(1.15, i === 0 ? 1.85 : 1.7, s)
      const isHero = h > 0.001
      g.visible = isHero || Math.abs(d) < 0.999
      if (!g.visible) return
      // away from its station a product arrives from the right and leaves up and left
      const [sx, sy, sz, rx, ry, rz, sc] = it.show
      const away = i === 0 && t < 0 ? 0 : d
      const X = sx + (away < 0 ? -away * 7 : -away * 5), Y = sy + (away < 0 ? away * 1.4 : away * 5), Z = sz + (away < 0 ? away * 5 : away * 2)
      const spin = i === 0 && t < 0 ? 0 : t * 0.7 + away * 1.6
      const k = i === 0 ? h : h > 0 ? 1 : 0, H = it.hero, exit = i === 0 ? 0 : (1 - h) * (H[0] > 0 ? 7 : -7)
      const mix = (a: number, b: number) => a + (b - a) * k
      const bob = Math.sin(time * 0.7 + i * 1.7) * 0.07
      g.position.set(mix(X, H[0] + exit) * (0.55 + 0.45 * wide), mix(Y, H[1]) + bob - (1 - rise) * 1.2, mix(Z, H[2]))
      g.rotation.set(mix(rx, H[3]) + py * 0.25, mix(ry + spin, H[4] + Math.sin(time * 0.35 + i) * 0.16) + px * 0.5 + (1 - rise) * (i === 0 ? 1.8 : 0.5), mix(rz, H[5]))
      g.scale.setScalar(mix(sc, H[6]) * (0.72 + 0.28 * wide) * (0.86 + 0.14 * rise))
    })
    dust.rotation.y = time * 0.008 + s * 0.05; dust.position.y = s * 0.25
    cam.position.x = px * 0.7; cam.position.y = -py * 0.45; cam.lookAt(0, 0, 0)
    r.render(scene, cam); pace(dt)
  })
  return { set: (p: number) => { target = p * (ITEMS.length + 1.25) }, destroy() { dead = true; stop(); ro.disconnect(); removeEventListener('pointermove', move); dispose(scene, r) } }
}
