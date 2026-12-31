import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Cutout } from '../components/Img'
import { Button, WaButton } from '../components/ui'
import { categoryBySlug } from '../data/categories'
import { useTier } from '../hooks/useTier'

/** Order must match ITEMS in three/showroom.ts. */
const STATIONS = [
  { slug: 'iphone', name: 'iPhone', line: 'Metal, glass and a camera worth carrying.', image: 'iphone-pro-burgundy' },
  { slug: 'macbook', name: 'MacBook', line: 'All day on your lap. Quiet, light, ready.', image: 'macbook-black' },
  { slug: 'airpods', name: 'AirPods', line: 'Lift the lid. Your music is already there.', image: 'airpods-pro' },
  { slug: 'apple-watch', name: 'Apple Watch', line: 'The small screen you will check the most.', image: 'watch-gold' },
  { slug: 'samsung', name: 'Samsung Galaxy', line: 'Flagships, folds and flips.', image: 'galaxy-ultra-violet' },
  { slug: 'google-pixel', name: 'Google Pixel', line: 'A camera with a mind of its own.', image: 'pixel-olive' },
  { slug: 'gaming', name: 'PlayStation 5', line: 'Tonight is sorted.', image: 'ps5' },
] as const
const FRAMES = 36
const END = STATIONS.length + 1.25

export function Showroom() {
  const tier = useTier(), root = useRef<HTMLElement>(null), gl = useRef<HTMLCanvasElement>(null), film = useRef<HTMLCanvasElement>(null)
  const [step, setStep] = useState(0), [ready, setReady] = useState(false), live = tier === 'live'

  useEffect(() => {
    if (tier !== 'live') return
    let gone = false, undo: (() => void)[] = []
    Promise.all([import('../three/showroom'), import('../motion/engine')]).then(([t, m]) => {
      if (gone || !gl.current || !root.current) return
      const room = t.createShowroom(gl.current, () => setReady(true))
      undo = [() => room.destroy(), m.progress(root.current, (p) => { room.set(p); setStep(Math.round(p * END)) })]
    }).catch(() => {})
    return () => { gone = true; undo.forEach((f) => f()); setReady(false) }
  }, [tier])

  // Phones: scroll scrubs a short pre-rendered film instead of running WebGL.
  useEffect(() => {
    if (tier !== 'film') return
    let gone = false, undo = () => {}
    const begin = async () => {
      const m = await import('../motion/engine')
      const imgs = await Promise.all(Array.from({ length: FRAMES }, async (_, i) => { const im = new Image(); im.src = `/img/film/${String(i).padStart(2, '0')}.webp`; await im.decode(); return im }))
      const c = film.current, box = root.current?.querySelector('.film-run')
      if (gone || !c || !box) return
      const g = c.getContext('2d')!; let last = -1
      undo = m.progress(box, (p) => { const i = Math.round(p * (FRAMES - 1)); if (i === last) return; last = i; g.clearRect(0, 0, c.width, c.height); g.drawImage(imgs[i], 0, 0, c.width, c.height) })
      setReady(true)
    }
    const kick = () => { removeEventListener('scroll', kick); removeEventListener('touchstart', kick); begin().catch(() => {}) }
    const id = setTimeout(kick, 6000) // or as soon as the visitor shows intent
    addEventListener('scroll', kick, { passive: true }); addEventListener('touchstart', kick, { passive: true })
    return () => { gone = true; undo(); clearTimeout(id); removeEventListener('scroll', kick); removeEventListener('touchstart', kick) }
  }, [tier])

  const hero = (
    <div className={`hero-copy ${live && step > 0 ? 'off' : ''}`} inert={live && step > 0}>
      <p className="brandline">VB Access The Tech</p>
      <h1><span>The future is closer</span> <span>than you think.</span></h1>
      <p className="lead">Discover premium technology, explore the latest devices and find your next upgrade — all under one roof.</p>
      <div className="row"><Button to="/products">Explore the collection</Button><Button to="/store" kind="line">Visit our store</Button></div>
    </div>
  )
  const statement = <h2>One destination. Every technology obsession.</h2>
  if (live)
    return (
      <section ref={root} className="stage" style={{ height: `${END * 72 + 100}vh` }}>
        <div className="stage-in">
          <canvas ref={gl} className={ready ? 'on' : ''} aria-hidden="true" />
          {!ready && <Poster />}
          {hero}
          <div className={`statement ${step === 1 ? 'on' : ''}`}>{statement}</div>
          {STATIONS.map((s, i) => (
            <div key={s.slug} className={`station ${step === i + 2 ? 'on' : ''}`} inert={step !== i + 2}>
              <h3>{s.name}</h3><p>{s.line}</p>
              <div className="row"><WaButton message={categoryBySlug(s.slug).message} /><Button to={`/${s.slug}`} kind="text">Explore {s.name}</Button></div>
            </div>
          ))}
          <a className="skip-stage" href="#universe">Skip to all categories</a>
        </div>
      </section>
    )
  return (
    <section ref={root} className="stage stage-film">
      <div className="film-run"><div className="film-in">{!(ready && tier === 'film') && <Poster />}<canvas ref={film} width={560} height={900} className={ready ? 'on' : ''} aria-hidden="true" />{hero}</div></div>
      <div className="swipe-head wrap">{statement}</div>
      <ul className="swipe" tabIndex={0} aria-label="Featured technology">
        {STATIONS.map((s) => (
          <li key={s.slug}><Link to={`/${s.slug}`}><Cutout image={s.image} alt="" sizes="70vw" /><h3>{s.name}</h3><p>{s.line}</p></Link><WaButton message={categoryBySlug(s.slug).message}>Ask price</WaButton></li>
        ))}
      </ul>
    </section>
  )
}
const Poster = () => <img className="poster" src="/img/film/00.webp" width={560} height={900} alt="iPhone in burgundy, seen from the back" fetchPriority="high" />
