/**
 * Scroll-driven film. Frames are studio renders shipped as images, so every
 * device shows the same picture quality and nothing is computed on the GPU.
 * Coarse frames arrive first and are refined, and neighbours are blended so
 * slow scrolling stays fluid between two frames.
 */
const PARALLEL = 6
export function createPlayer(canvas: HTMLCanvasElement, dir: string, count: number, onFrame: (p: number) => void) {
  const g = canvas.getContext('2d', { alpha: false })!, blobs: (Blob | undefined)[] = [], bitmaps = new Map<number, ImageBitmap>(), decoding = new Set<number>(), asked = new Set<number>()
  const reach = count > 200 ? 14 : 8
  let target = 0, cur = 0, id = 0, last = 0, dead = false, busy = 0, seen = true, painted = '', moved = 0
  const order: number[] = []
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i)
  const want = () => {
    // What is about to be seen comes before the general refinement order.
    const c = Math.round(target * (count - 1))
    for (let d = 0; d <= 3; d++) for (const i of [c + d, c - d]) if (i >= 0 && i < count && !asked.has(i)) return i
    while (order.length) { const i = order.shift()!; if (!asked.has(i)) return i }
    return -1
  }
  const pump = () => {
    while (!dead && busy < PARALLEL) {
      const i = want(); if (i < 0) return
      asked.add(i); busy++
      fetch(`${dir}/${String(i).padStart(3, '0')}.webp`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob() }).then((b) => { blobs[i] = b; wake() }).catch(() => {}).finally(() => { busy--; pump() })
    }
  }
  const decode = (i: number) => {
    const b = blobs[i]; if (!b || bitmaps.has(i) || decoding.has(i)) return
    decoding.add(i)
    createImageBitmap(b).then((m) => { decoding.delete(i); if (dead) m.close(); else { bitmaps.set(i, m); painted = ''; wake() } }).catch(() => decoding.delete(i))
  }
  const near = (i: number) => { for (let d = 0; d < count; d++) { if (bitmaps.has(i - d)) return i - d; if (bitmaps.has(i + d)) return i + d } return -1 }
  const nearBlob = (i: number) => { for (let d = 0; d < count; d++) { if (blobs[i - d]) return i - d; if (blobs[i + d]) return i + d } return -1 }
  const paint = () => {
    const f = cur * (count - 1), i = Math.floor(f), k = f - i
    const b = nearBlob(Math.round(f)); if (b >= 0) decode(b)
    for (let d = 0; d <= reach / 2; d++) { decode(i + d); decode(i - d) }
    for (const [n, m] of bitmaps) if (Math.abs(n - i) > reach) { m.close(); bitmaps.delete(n) }
    const exact = bitmaps.has(i), a = exact ? i : near(i); if (a < 0) return
    const soft = Math.min(1, Math.max(0, (k - 0.2) / 0.6)), mix = exact && soft && bitmaps.has(i + 1) ? soft * soft * (3 - 2 * soft) : 0, key = `${a}:${mix.toFixed(2)}`
    if (key === painted) return
    painted = key
    g.globalAlpha = 1; g.drawImage(bitmaps.get(a)!, 0, 0, canvas.width, canvas.height)
    if (mix) { g.globalAlpha = mix; g.drawImage(bitmaps.get(i + 1)!, 0, 0, canvas.width, canvas.height) }
    if (!canvas.classList.contains('on')) canvas.classList.add('on')
  }
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now
    // Once the scroll rests, settle on a whole frame so the picture is perfectly sharp.
    const rest = now - moved > 90, goal = rest ? Math.round(target * (count - 1)) / (count - 1) : target
    cur += (goal - cur) * (1 - Math.exp(-dt * 9)); if (Math.abs(goal - cur) < 0.00004) cur = goal
    paint(); onFrame(cur)
    id = seen && (!rest || cur !== goal || decoding.size) ? requestAnimationFrame(tick) : 0
  }
  const wake = () => { if (!id && !dead && seen) { last = performance.now(); id = requestAnimationFrame(tick) } }
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake() }); io.observe(canvas)
  pump(); wake()
  return {
    set(p: number) { moved = performance.now(); target = Math.min(1, Math.max(0, p)); wake(); pump() },
    destroy() { dead = true; cancelAnimationFrame(id); io.disconnect(); bitmaps.forEach((m) => m.close()); bitmaps.clear(); blobs.length = 0 },
  }
}
