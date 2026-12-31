import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button, Cut, WaButton } from '../components/ui'
import { business, prettyPhone, whatsapp } from '../data/business'
import { hasFastWebGL, useNear, useTier } from '../hooks/useTier'
import { indianMobile, submitForm } from '../utils/forms'

const STOPS = ['Earth', 'Asia', 'India', 'Uttar Pradesh', 'Ghaziabad']
const INTERESTS = ['iPhone', 'MacBook', 'iPad', 'AirPods', 'Apple Watch', 'Samsung', 'Google Pixel', 'PS5 / Gaming', 'Smart LED', 'Sell My Phone', 'Exchange My Phone', 'Other']

function Journey() {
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
        <div className={`journey-copy ${!still && p > 0.12 ? 'off' : ''}`}><h1>Find us. Experience the technology.</h1><p className="lead">Scroll to travel to our door, or go straight to <a href="#enquire">the enquiry form</a>.</p></div>
        <ol className="stops" aria-hidden="true">{STOPS.map((s, i) => <li key={s} className={i === stop ? 'on' : i < stop ? 'past' : ''}>{s}</li>)}</ol>
        <div className={`arrive ${end ? 'on' : ''}`} inert={!end}><p className="arrive-name">{business.name}</p><p>{business.address}</p><Button href={business.directions}>Get directions</Button></div>
      </div>
    </section>
  )
}

type State = 'idle' | 'sending' | 'sent' | 'error'
export default function Contact() {
  const [state, setState] = useState<State>('idle'), [err, setErr] = useState<Record<string, string>>({}), [last, setLast] = useState(''), done = useRef<HTMLDivElement>(null)
  useEffect(() => { if (state === 'sent') done.current?.focus() }, [state])
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form)) as Record<string, string>, bad: Record<string, string> = {}, mobile = indianMobile(d.mobile)
    if (d.name.trim().length < 2) bad.name = 'Please enter your name.'
    if (!mobile) bad.mobile = 'Enter a 10-digit Indian mobile number.'
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) bad.email = 'This email address does not look right.'
    if (!d.interest) bad.interest = 'Choose what you are interested in.'
    setErr(bad)
    const first = Object.keys(bad)[0]
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return }
    setLast(`Hello VB Access The Tech, this is ${d.name.trim()}. I am interested in: ${d.interest}.${d.message.trim() ? ` ${d.message.trim()}` : ''}`)
    setState('sending')
    try { await submitForm('enquiry', { ...d, mobile: mobile! }); setState('sent') } catch { setState('error') }
  }
  const field = (name: string) => ({ id: name, name, 'aria-invalid': !!err[name], 'aria-describedby': err[name] ? `${name}-e` : undefined })
  const msg = (name: string) => err[name] && <p className="err" id={`${name}-e`}>{err[name]}</p>
  return (
    <>
      <Journey />
      <section id="enquire" className="wrap contact">
        <div className="contact-side"><Cut text="Talk to us." />
          <ul className="lines">{business.phones.map((p) => <li key={p}><a className="num" href={`tel:+91${p}`}>{prettyPhone(p)}</a><a href={whatsapp(undefined, p)} target="_blank" rel="noopener" aria-label={`WhatsApp ${prettyPhone(p)}`}>WhatsApp</a></li>)}</ul>
          <address>{business.address}</address>
          <div className="row"><Button href={business.directions} kind="line">Google Maps directions</Button></div>
          <div className="community"><h3>Join our tech community</h3><p>A WhatsApp group for updates from the store. For a personal reply, message one of the numbers above.</p><Button href={business.community} kind="line">Join our tech community</Button></div>
        </div>
        {state === 'sent' ? (
          <div className="panel sent" ref={done} tabIndex={-1} role="status"><h2>Enquiry sent.</h2><p>Thank you. We have your details and will get back to you. In a hurry? Send the same message on WhatsApp.</p><div className="row"><WaButton message={last}>Continue on WhatsApp</WaButton><button type="button" className="btn btn-line" onClick={() => setState('idle')}><span>Send another</span></button></div></div>
        ) : (
          <form className="panel" onSubmit={send} noValidate>
            <p className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></p>
            <label htmlFor="name">Full name</label><input {...field('name')} autoComplete="name" required />{msg('name')}
            <label htmlFor="mobile">Mobile number</label><input {...field('mobile')} type="tel" inputMode="tel" autoComplete="tel" required />{msg('mobile')}
            <label htmlFor="email">Email address <small>(optional)</small></label><input {...field('email')} type="email" autoComplete="email" />{msg('email')}
            <label htmlFor="interest">Interested in</label><select {...field('interest')} defaultValue="" required><option value="" disabled>Choose one</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>{msg('interest')}
            <label htmlFor="message">Your message</label><textarea {...field('message')} rows={4} />
            {state === 'error' && <div className="fail" role="alert"><p>Your enquiry was not sent. Check your connection and try again, or send it on WhatsApp now.</p><WaButton message={last}>Send on WhatsApp</WaButton></div>}
            <button className="btn btn-gold wide" disabled={state === 'sending'}><span>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</span></button>
          </form>
        )}
      </section>
    </>
  )
}
