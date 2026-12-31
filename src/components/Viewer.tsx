import { useEffect, useRef, useState } from 'react'
import type { Hero } from '../data/categories'
import { useTier } from '../hooks/useTier'
import type { createViewer } from '../three/viewer'
import { HeroCut } from './Img'

/** Live, draggable 3D on capable desktops. Studio renders everywhere else. */
export function Viewer({ hero, name }: { hero: Hero; name: string }) {
  const tier = useTier(), c = useRef<HTMLCanvasElement>(null), v = useRef<ReturnType<typeof createViewer> | null>(null), [ready, setReady] = useState(false), latest = useRef(hero)
  latest.current = hero
  useEffect(() => {
    if (tier !== 'live') return
    let gone = false
    import('../three/viewer').then((m) => { if (!gone && c.current) v.current = m.createViewer(c.current, latest.current, () => setReady(true)) }).catch(() => {})
    return () => { gone = true; v.current?.destroy(); v.current = null; setReady(false) }
  }, [tier])
  useEffect(() => { v.current?.show(hero).catch(() => {}) }, [hero])
  return (
    <div className={`viewer ${ready ? 'ready' : ''}`}>
      <div className="viewer-still" key={hero.image}><HeroCut image={hero.image} alt={`${name}, ${hero.label}, illustrative render`} eager /></div>
      {tier === 'live' && <canvas ref={c} aria-hidden="true" />}
      {ready && <div className="turn"><button type="button" onClick={() => v.current?.nudge(-1)} aria-label="Turn left">←</button><span>Drag to turn</span><button type="button" onClick={() => v.current?.nudge(1)} aria-label="Turn right">→</button></div>}
    </div>
  )
}
