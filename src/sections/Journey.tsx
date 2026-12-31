import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Img } from '../components/Img'
import { Button } from '../components/ui'
import { business } from '../data/business'
import { hasFastWebGL, useNear, useTier } from '../hooks/useTier'

const STOPS = ['Earth', 'Asia', 'India', 'Uttar Pradesh', 'Ghaziabad']

/** Flies from space to Ghaziabad, then opens the marker into a photo of the real storefront. */
export function Journey({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null), c = useRef<HTMLCanvasElement>(null), tier = useTier(), near = useNear(root, '200px'), [ready, setReady] = useState(false), [p, setP] = useState(0)
  const still = tier === 'still'
  useEffect(() => {
    if (tier === 'pending' || !near || !hasFastWebGL()) return
    let gone = false, undo: (() => void)[] = []
    const go = () => Promise.all([import('../three/globe'), import('../motion/engine')]).then(([g, m]) => {
      if (gone || !c.current || !root.current) return
      const globe = g.createGlobe(c.current, tier !== 'live', () => setReady(true))
      undo = [() => globe.destroy()]
      if (still) globe.set(0.62)
      else undo.push(m.progress(root.current, (v) => { globe.set(Math.min(1, v * 1.12)); setP(v) }))
    }).catch(() => {})
    // Let the page settle first on phones.
    const id = setTimeout(go, tier === 'live' ? 0 : 1200)
    return () => { gone = true; clearTimeout(id); undo.forEach((f) => f()); setReady(false) }
  }, [tier, near, still])
  const stop = still ? 4 : Math.min(4, Math.floor(p * 5.6)), end = still || p > 0.8
  return (
    <section ref={root} className={`journey ${still ? 'is-still' : ''}`}>
      <div className="journey-in">
        <div className={`globe-still ${ready ? 'off' : ''}`} aria-hidden="true" />
        <canvas ref={c} className={ready ? 'on' : ''} aria-hidden="true" />
        <div className={`journey-copy ${!still && p > 0.12 ? 'off' : ''}`}>{children}</div>
        <ol className="stops" aria-hidden="true">{STOPS.map((s, i) => <li key={s} className={i === stop ? 'on' : i < stop ? 'past' : ''}>{s}</li>)}</ol>
        <figure className={`door ${end ? 'on' : ''}`}><Img name="store-front" widths={[976, 560]} w={976} h={1128} alt="VB Access The Tech storefront at night with its lit sign" sizes="(max-width: 900px) 80vw, 40vw" /></figure>
        <div className={`arrive ${end ? 'on' : ''}`} inert={!end}><p className="arrive-name">{business.name}</p><p>{business.address}</p><Button href={business.directions}>Get directions</Button></div>
      </div>
    </section>
  )
}
