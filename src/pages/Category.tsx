import { useState } from 'react'
import { Link } from 'react-router'
import { Cutout, Scene } from '../components/Img'
import { NO_PREF, PrefBar, ProductCard } from '../components/ProductCard'
import { Button, Cut, WaButton } from '../components/ui'
import { Variants } from '../components/Variants'
import { Viewer } from '../components/Viewer'
import { categoryBySlug } from '../data/categories'
import { products, type CategorySlug } from '../data/products'

export default function Category({ slug }: { slug: CategorySlug }) {
  const c = categoryBySlug(slug), [i, setI] = useState(0), [pref, setPref] = useState(NO_PREF), list = products[slug]
  return (
    <div className={`cat-page look-${c.look}`} style={{ '--a': c.accent } as React.CSSProperties}>
      <section className="cat-hero">
        <div className="wrap cat-hero-in">
          <div className="cat-copy"><p className="crumb"><Link to="/products">Products</Link> / {c.name}</p><h1>{c.headline}</h1><p className="lead">{c.intro}</p>
            <div className="row"><WaButton message={c.message} /><Button href="#models" kind="line">See {c.name === 'Smart LED & Accessories' ? 'the range' : 'models'}</Button></div>
            {c.heroes.length > 1 && <div className="big-dots" role="group" aria-label="Choose a finish">{c.heroes.map((h, k) => <button key={h.label} type="button" aria-pressed={k === i} onClick={() => setI(k)} style={{ '--c': h.hex } as React.CSSProperties}><i />{h.label}</button>)}</div>}
          </div>
          <Viewer hero={c.heroes[i]} name={c.name} />
        </div>
      </section>
      <section className={`cat-scene ${c.scene ? '' : 'no-pic'}`}>
        {c.scene && <div className="scene-clip" data-mask=""><Scene name={c.scene} alt="" /></div>}
        {!c.scene && <div className="trio wrap" data-reveal-group="">{list.slice(0, 3).map((p) => <Cutout key={p.id} image={p.image} alt={`${p.name}, illustrative render`} sizes="30vw" />)}</div>}
        <div className="wrap scene-copy"><Cut text={c.sceneTitle} /><p className="lead" data-reveal="">{c.sceneText}</p></div>
      </section>
      <section className="wrap advice" data-reveal-group="">{c.details.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</section>
      <section id="models" className="wrap models">
        <Cut text={slug === 'smart-led' ? 'Browse the range' : `Find your ${c.name}`} />
        <PrefBar pref={pref} set={setPref} origin={c.variants} />
        <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} pref={pref} />)}</div>
        <p className="fine">Colours and storage shown are the manufacturer’s options, not a list of what is in stock. Do not see your model? <a href="#ask">Ask us.</a></p>
      </section>
      {c.variants && <Variants />}
      <section id="ask" className="wrap ask-band"><div><h2>See it in person.</h2><p>Hold it, compare it and ask anything. Message first and we will tell you what is in store.</p></div><div className="row"><WaButton message={c.message}>WhatsApp us</WaButton><Button to="/store" kind="line">Visit our store</Button><Button to="/exchange" kind="line">Exchange your phone</Button></div></section>
      <section className="wrap related"><h2>Goes well with</h2><div>{c.related.map((s) => { const r = categoryBySlug(s); return <Link key={s} to={`/${s}`}><Cutout image={r.cardImage} alt="" sizes="30vw" /><span>{r.name}</span></Link> })}</div></section>
    </div>
  )
}
