import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { NO_PREF, PrefBar, ProductCard } from '../components/ProductCard'
import { Variants } from '../components/Variants'
import { WaButton } from '../components/ui'
import { categories } from '../data/categories'
import { products, type CategorySlug } from '../data/products'

export default function Products() {
  const [cat, setCat] = useState<CategorySlug | 'all'>('all'), [q, setQ] = useState(''), [pref, setPref] = useState(NO_PREF)
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return categories.filter((c) => cat === 'all' || c.slug === cat).map((c) => ({ c, list: products[c.slug].filter((p) => words.every((w) => `${p.name} ${c.name} ${p.note ?? ''}`.toLowerCase().includes(w))) })).filter((x) => x.list.length)
  }, [cat, q])
  const count = shown.reduce((n, x) => n + x.list.length, 0)
  return (
    <>
      <section className="page-head wrap"><h1>Everything, in one place.</h1><p className="lead">Pick a device, choose your options and ask for today’s price. It takes one tap.</p></section>
      <div className="finder"><div className="wrap">
        <label className="search"><span className="sr">Search products</span><input type="search" placeholder="Search, for example 17 Pro" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="chips scroll" role="group" aria-label="Category"><button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>{categories.map((c) => <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.name}</button>)}</div>
      </div></div>
      <div className="wrap models">
        <PrefBar pref={pref} set={setPref} origin />
        <p className="sr" role="status">{count} products shown</p>
        {shown.map(({ c, list }) => <section key={c.slug} className="group"><div className="group-head"><h2>{c.name}</h2><Link to={`/${c.slug}`}>Explore {c.name}</Link></div><div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} pref={pref} />)}</div></section>)}
        {!count && <div className="empty"><h2>No match for “{q}”.</h2><p>We may still be able to help. Send us the model name and we will check.</p><WaButton message={`Hello VB Access The Tech, I am looking for: ${q}. Do you have it?`}>Ask on WhatsApp</WaButton></div>}
      </div>
      <Variants />
    </>
  )
}
