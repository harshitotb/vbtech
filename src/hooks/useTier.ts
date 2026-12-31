import { useEffect, useState } from 'react'

/** 'live' and 'film' both play the landing film; 'live' also gets the sharper globe. 'still' honours reduced motion and data saver. */
export type Tier = 'pending' | 'live' | 'film' | 'still'
type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }

export function readTier(): Tier {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'still'
  const n = navigator as Nav
  if (n.connection?.saveData || /2g/.test(n.connection?.effectiveType ?? '')) return 'still'
  const small = matchMedia('(max-width: 900px), (pointer: coarse)').matches
  const weak = (n.deviceMemory ?? 8) < 4 || (n.hardwareConcurrency ?? 8) < 4
  if (new URLSearchParams(location.search).get('view') === '3d') return 'live' // for testing
  return small || weak || !hasFastWebGL() ? 'film' : 'live'
}
export function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}
/** False when the browser draws WebGL on the processor, which would freeze the page. */
export function hasFastWebGL() {
  if (new URLSearchParams(location.search).get('view') === '3d') return hasWebGL()
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  if (!gl) return false
  const info = gl.getExtension('WEBGL_debug_renderer_info'), name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return !/swiftshader|llvmpipe|software|basic render/i.test(name)
}
export function useTier(): Tier {
  const [tier, set] = useState<Tier>('pending')
  useEffect(() => set(readTier()), [])
  return tier
}
/** True once the element has come within `margin` of the viewport. */
export function useNear(ref: React.RefObject<HTMLElement | null>, margin = '400px') {
  const [near, set] = useState(false)
  useEffect(() => {
    if (!ref.current || near) return
    const io = new IntersectionObserver((e) => e[0].isIntersecting && set(true), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, near, margin])
  return near
}
