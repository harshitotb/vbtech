import { useState } from 'react'
import { Link } from 'react-router'
import { Cutout, HeroCut, Scene } from '../components/Img'
import { Button, Cut, Slit, WaButton } from '../components/ui'
import { categories, categoryBySlug } from '../data/categories'
import { ExchangeBand, ExchangeStrip } from '../sections/ExchangeBand'
import { Gallery } from '../sections/Gallery'
import { Film } from '../sections/Film'
import { Journey } from '../sections/Journey'

const WHY: [string, string][] = [
  ['Many brands, one counter', 'Compare Apple, Samsung, Google and PlayStation without crossing the city.'], ['New and pre-owned', 'Ask for either, where available. We will always tell you which one you are looking at.'],
  ['Indian and international', 'Know the variant, warranty and paperwork before you pay.'], ['Inspected in store', 'Our team checks your old phone in person before giving you its final value.'],
  ['Help from real people', 'Tell us your budget and what you do all day. We will narrow it down.'], ['Competitive pricing', 'Message us for today’s price before you travel.'],
]
export default function Home() {
  const ip = categoryBySlug('iphone'), [col, setCol] = useState(0)
  return (
    <>
      <Film />
      <ExchangeStrip />
      <section id="universe" className="universe" data-pin="">
        <div className="wrap"><Cut text="Explore our universe" /></div>
        <div className="track-wrap"><ul className="track" data-track="">
          {categories.map((c) => (
            <li key={c.slug}><Link to={`/${c.slug}`} className={`cat look-${c.look}`} style={{ '--a': c.accent } as React.CSSProperties}>
              <Cutout image={c.cardImage} alt="" sizes="(max-width: 900px) 60vw, 320px" />
              <div><h3>{c.name}</h3><p>{c.card}</p><span className="more">Discover more</span></div>
            </Link></li>
          ))}
        </ul></div>
      </section>

      <section className="finish wrap">
        <div className="finish-pic">{ip.heroes.map((h, i) => <div key={h.label} className={i === col ? 'on' : ''}>{(i === col || i === 0) && <HeroCut image={h.image} alt={i === col ? `iPhone Pro in ${h.label}` : ''} />}</div>)}</div>
        <div><Cut as="h3" text="Which one is yours?" /><p className="lead" data-reveal="">Four finishes on iPhone 18 Pro. Tap to try them on.</p>
          <div className="big-dots" role="group" aria-label="iPhone 18 Pro colour">{ip.heroes.map((h, i) => <button key={h.label} type="button" aria-pressed={i === col} onClick={() => setCol(i)} style={{ '--c': h.hex } as React.CSSProperties}><i />{h.label}</button>)}</div>
          <WaButton message={`Hello VB Access The Tech, I am interested in an iPhone 18 Pro in ${ip.heroes[col].label}. Please share current availability and price.`}>Ask price in {ip.heroes[col].label}</WaButton></div>
      </section>

      <section className="full eco"><Scene name="ecosystem" alt="MacBook, iPad, iPhone, Apple Watch and AirPods arranged on a dark reflective surface" />
        <div className="wrap full-in top-text"><Cut text="Your world. Perfectly connected." /><p className="lead" data-reveal="">Start a note on iPhone, finish it on MacBook. Answer a call from your wrist.</p>
          <div className="row links" data-reveal=""><Link to="/macbook">MacBook</Link><Link to="/ipad">iPad</Link><Link to="/airpods">AirPods</Link><Link to="/apple-watch">Apple Watch</Link></div></div>
      </section>

      <ExchangeBand />

      <section className="why wrap"><Cut text="Why VB Access The Tech" /><ul data-reveal-group="">{WHY.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
      <Journey><h2>From anywhere on Earth, to our door.</h2><p className="lead">Keep scrolling. We will take you to Ghaziabad.</p></Journey>
      <section className="film wrap"><div className="film-head"><Cut text="Come and see it for yourself." /><p className="lead" data-reveal="">This is our actual store in Ghaziabad. No stock photos here.</p></div><Gallery /></section>
      <section className="story-teaser"><div className="wrap">
        <Cut text="Two brothers. One vision. A world of technology." />
        <div className="story-cols"><p data-reveal="">Vishal and Badal Tyagi are brothers from Noida’s Sector 106, with a shared love of technology.</p><p data-reveal="">So they built something together: a store in Ghaziabad where you can hold the phone, ask the awkward questions and get a straight answer.</p></div>
        <Button to="/about" kind="line">Read our story</Button></div>
      </section>
      <Final />
    </>
  )
}
export const Final = () => (
  <section className="final"><Slit /><div className="wrap"><Cut text="Your next tech story starts here." /><div className="row" data-reveal=""><Button to="/products">Explore products</Button><Button to="/store" kind="line">Visit our store</Button><Button to="/contact" kind="line">Contact us</Button></div></div></section>
)
