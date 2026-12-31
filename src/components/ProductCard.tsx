import { useState } from 'react'
import { PRICE_NOTE, whatsapp } from '../data/business'
import type { Product } from '../data/products'
import { Cutout } from './Img'
import { WaIcon } from './ui'

export type Pref = { condition: string; origin: string }
export const NO_PREF: Pref = { condition: 'Any', origin: 'Any' }

export function ProductCard({ p, pref = NO_PREF }: { p: Product; pref?: Pref }) {
  const [storage, setStorage] = useState<string | null>(null), [colour, setColour] = useState<string | null>(null)
  const want = [p.name, storage, colour].filter(Boolean).join(', ')
  const extra = [pref.condition !== 'Any' && `Condition: ${pref.condition}.`, pref.origin !== 'Any' && `Variant: ${pref.origin}.`].filter(Boolean).join(' ')
  const msg = `Hello VB Access The Tech, I am interested in: ${want}. ${extra ? extra + ' ' : ''}Please share current availability and price.`
  return (
    <article className="card" id={p.id}>
      <div className="card-pic"><Cutout image={p.image} alt={`${p.name}, illustrative render`} sizes="(max-width: 600px) 60vw, 260px" /></div>
      <h3>{p.name}</h3>
      {p.note && <p className="card-note">{p.note}</p>}
      {p.storage && <Chips label={p.storage[0].endsWith('mm') ? 'Size' : 'Storage'} of={p.name} items={p.storage} value={storage} set={setStorage} />}
      {p.colours && (
        <div className="dots" role="group" aria-label={`${p.name} colour`}>
          {p.colours.map(([n, hex]) => <button key={n} type="button" aria-pressed={colour === n} title={n} aria-label={n} style={{ '--c': hex } as React.CSSProperties} onClick={() => setColour(colour === n ? null : n)} />)}
          <span aria-live="polite">{colour ?? 'Pick a colour'}</span>
        </div>
      )}
      <div className="card-end">
        <p className="price">{p.price ?? PRICE_NOTE}</p>
        <a className="ask" href={whatsapp(msg)} target="_blank" rel="noopener" aria-label={`Ask the price of ${p.name} on WhatsApp`}><WaIcon /> Ask price</a>
      </div>
    </article>
  )
}
function Chips({ label, of, items, value, set }: { label: string; of: string; items: string[]; value: string | null; set: (v: string | null) => void }) {
  return <div className="chips" role="group" aria-label={`${of} ${label.toLowerCase()}`}>{items.map((s) => <button key={s} type="button" aria-pressed={value === s} onClick={() => set(value === s ? null : s)}>{s}</button>)}</div>
}
export function PrefBar({ pref, set, origin }: { pref: Pref; set: (p: Pref) => void; origin: boolean }) {
  const row = (label: string, key: keyof Pref, opts: string[]) => (
    <fieldset><legend>{label}</legend><div className="seg">{opts.map((o) => <label key={o}><input type="radio" name={key} checked={pref[key] === o} onChange={() => set({ ...pref, [key]: o })} /><span>{o}</span></label>)}</div></fieldset>
  )
  return <div className="prefs">{row('Condition', 'condition', ['Any', 'New', 'Pre-owned'])}{origin && row('Variant', 'origin', ['Any', 'Indian', 'International'])}<p>Your choices are added to the WhatsApp message.</p></div>
}
