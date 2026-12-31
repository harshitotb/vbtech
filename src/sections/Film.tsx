import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Cutout } from '../components/Img'
import { Button, WaButton } from '../components/ui'
import { categoryBySlug } from '../data/categories'
import { useTier } from '../hooks/useTier'

/** Length of the rendered camera move, in the same units as tools/render/film.py. */
const LENGTH = 9
const FRAMES = { d: 271, m: 136 }
const STATIONS = [
  { slug: 'iphone', at: [1.78, 2.3], name: 'iPhone', line: 'Metal, glass and a camera worth carrying.', image: 'iphone-pro-burgundy' },
  { slug: 'macbook', at: [3.1, 3.78], name: 'MacBook', line: 'All day on your lap. Quiet, light, ready.', image: 'macbook-black' },
  { slug: 'airpods', at: [4.18, 4.76], name: 'AirPods', line: 'Lift the lid. Your music is already there.', image: 'airpods-pro' },
  { slug: 'apple-watch', at: [5.2, 5.74], name: 'Apple Watch', line: 'The small screen you will check the most.', image: 'watch-gold' },
  { slug: 'samsung', at: [6.1, 6.78], name: 'Samsung Galaxy', line: 'Flagships, folds and flips.', image: 'galaxy-ultra-violet' },
  { slug: 'google-pixel', at: [7.3, 7.8], name: 'Google Pixel', line: 'A camera with a mind of its own.', image: 'pixel-olive' },
  { slug: 'gaming', at: [8.34, 9.2], name: 'PlayStation 5', line: 'Tonight is sorted.', image: 'ps5' },
] as const
const HERO_END = 0.5, SAY = [0.72, 1.42]

export function Film() {
  const tier = useTier(), root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), bar = useRef<HTMLElement>(null)
  const [scene, setScene] = useState('hero')
  useEffect(() => {
    if (tier === 'pending' || tier === 'still') return
    let gone = false, undo: (() => void)[] = []
    const start = async () => {
      const [{ createPlayer }, m] = await Promise.all([import('../motion/player'), import('../motion/engine')])
      if (gone || !canvas.current || !root.current) return
      const tall = matchMedia('(max-aspect-ratio: 4/5)').matches, set = tall ? 'm' : 'd'
      canvas.current.width = tall ? 700 : 1600; canvas.current.height = tall ? 1400 : 900
      const player = createPlayer(canvas.current, `/film/v2/${set}`, FRAMES[set], (p) => {
        const t = p * LENGTH
        setScene(t < HERO_END ? 'hero' : t > SAY[0] && t < SAY[1] ? 'say' : STATIONS.find((s) => t > s.at[0] && t < s.at[1])?.slug ?? '')
        if (bar.current) bar.current.style.transform = `scaleX(${p})`
      })
      undo = [() => player.destroy(), m.progress(root.current, player.set)]
    }
    // Phones wait for the first sign of interest, so opening the page costs one image.
    const kick = () => { off(); start().catch(() => {}) }
    const events = ['scroll', 'touchstart', 'pointermove', 'keydown'] as const
    const off = () => { clearTimeout(id); events.forEach((e) => removeEventListener(e, kick)) }
    const id = setTimeout(kick, matchMedia('(pointer: coarse)').matches ? 4500 : 1200)
    events.forEach((e) => addEventListener(e, kick, { passive: true }))
    return () => { gone = true; off(); undo.forEach((f) => f()) }
  }, [tier])
  const still = tier === 'still'
  return (
    <section ref={root} className={`film-stage ${still ? 'is-still' : ''}`}>
      <div className="film-view">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet="/film/v2/m/first.webp" width={700} height={1400} />
          <img className="film-pic" src="/film/v2/d/first.webp" width={1600} height={900} alt="Burgundy iPhone standing in a dark studio, lit from the side" fetchPriority="high" />
        </picture>
        <canvas ref={canvas} className="film-pic" aria-hidden="true" />
        <div className="film-shade" aria-hidden="true" />
        <div className={`hero-copy ${scene === 'hero' || still ? '' : 'off'}`} inert={scene !== 'hero' && !still}>
          <p className="brandline">VB Access The Tech</p>
          <h1><span>The future is closer</span> <span>than you think.</span></h1>
          <p className="lead">Discover premium technology, explore the latest devices and find your next upgrade — all under one roof.</p>
          <div className="row"><Button to="/products">Explore the collection</Button><Button to="/store" kind="line">Visit our store</Button></div>
        </div>
        {!still && <>
          <h2 className={`statement ${scene === 'say' ? 'on' : ''}`}>One destination. Every technology obsession.</h2>
          {STATIONS.map((s) => (
            <div key={s.slug} className={`station ${scene === s.slug ? 'on' : ''}`} inert={scene !== s.slug}>
              <h3>{s.name}</h3><p>{s.line}</p>
              <div className="row"><WaButton message={categoryBySlug(s.slug).message} /><Button to={`/${s.slug}`} kind="text">Explore {s.name}</Button></div>
            </div>
          ))}
          <a className="skip-stage" href="#universe">Skip the film</a>
          <div className="film-bar" aria-hidden="true"><i ref={bar} /></div>
        </>}
      </div>
      {still && <ul className="swipe" tabIndex={0} aria-label="Featured technology">{STATIONS.map((s) => <li key={s.slug}><Link to={`/${s.slug}`}><Cutout image={s.image} alt="" sizes="70vw" /><h3>{s.name}</h3><p>{s.line}</p></Link><WaButton message={categoryBySlug(s.slug).message}>Ask price</WaButton></li>)}</ul>}
    </section>
  )
}
