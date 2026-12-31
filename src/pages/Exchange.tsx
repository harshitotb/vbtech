import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Cutout } from '../components/Img'
import { Button, Cut, WaButton } from '../components/ui'
import { INSPECTION_NOTE } from '../data/business'
import { indianMobile, submitForm } from '../utils/forms'

const BRANDS = [['Apple', 'iPhone'], ['Samsung', 'Samsung'], ['Google', 'Pixel'], ['Other', 'Another brand']] as const
const MODELS: Record<string, string[]> = {
  Apple: ['iPhone 18 Pro Max', 'iPhone 18 Pro', 'iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone Air', 'iPhone 17', 'iPhone 17e', 'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 16e', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini', 'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11', 'iPhone XS Max', 'iPhone XS', 'iPhone XR', 'iPhone X', 'iPhone SE'],
  Samsung: ['Galaxy S26 Ultra', 'Galaxy S26+', 'Galaxy S26', 'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25', 'Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23', 'Galaxy S22 Ultra', 'Galaxy S22', 'Galaxy S21', 'Galaxy Z Fold7', 'Galaxy Z Fold6', 'Galaxy Z Fold5', 'Galaxy Z Fold4', 'Galaxy Z Flip7', 'Galaxy Z Flip6', 'Galaxy Z Flip5', 'Galaxy A Series', 'Galaxy M Series', 'Galaxy F Series'],
  Google: ['Pixel 11 Pro XL', 'Pixel 11 Pro', 'Pixel 11', 'Pixel 10 Pro XL', 'Pixel 10 Pro', 'Pixel 10', 'Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 9a', 'Pixel 8 Pro', 'Pixel 8', 'Pixel 8a', 'Pixel 7 Pro', 'Pixel 7', 'Pixel 7a', 'Pixel 6a'],
  Other: ['OnePlus', 'Xiaomi / Redmi', 'POCO', 'realme', 'vivo', 'iQOO', 'OPPO', 'Motorola', 'Nothing'],
}
const STORAGE = ['64GB', '128GB', '256GB', '512GB', '1TB', '2TB', 'Not sure']
const CONDITION: [string, string][] = [['New', 'Sealed or never used'], ['Like new', 'No visible marks'], ['Good', 'Light marks, works perfectly'], ['Worn', 'Clear scratches or dents'], ['Damaged', 'Cracked, or something does not work']]
const ISSUES = ['Cracked screen', 'Cracked back', 'Weak battery', 'Camera problem', 'Face or fingerprint unlock fails', 'Speaker or mic problem', 'Does not switch on', 'Repaired before']
const STEPS = ['Brand', 'Model', 'Storage', 'Condition', 'Your details']

export default function Exchange() {
  const [params] = useSearchParams(), top = useRef<HTMLDivElement>(null), moved = useRef(false)
  const [step, setStep] = useState(0), [err, setErr] = useState<Record<string, string>>({}), [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [f, setF] = useState({ intent: 'exchange', brand: '', model: '', storage: '', condition: '', issues: [] as string[], details: '', wants: '', name: '', mobile: '' })
  const put = (p: Partial<typeof f>) => setF((o) => ({ ...o, ...p })), pick = (p: Partial<typeof f>) => { put(p); go(step + 1) }
  const go = (n: number) => { moved.current = true; setErr({}); setStep(n) }
  useEffect(() => {
    const b = params.get('brand'), i = params.get('intent')
    if (i === 'sell' || i === 'exchange') put({ intent: i })
    if (b && MODELS[b]) { put({ brand: b }); setStep(1) }
    if (b || i) document.getElementById('start')?.scrollIntoView()
  }, [params])
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: true }) }, [step, state])

  const mobile = indianMobile(f.mobile)
  const text = [`Hello VB Access The Tech, I would like to ${f.intent} my phone.`, `Phone: ${f.brand === 'Other' ? '' : f.brand + ' '}${f.model}, ${f.storage}`, `Condition: ${f.condition}${f.issues.length ? ` (${f.issues.join(', ')})` : ''}`, f.details && `Notes: ${f.details}`, f.intent === 'exchange' && f.wants && `Upgrading to: ${f.wants}`, `Name: ${f.name.trim()}`].filter(Boolean).join('\n')
  const nextModel = (e: FormEvent) => { e.preventDefault(); if (f.model.trim().length < 2) return setErr({ model: 'Enter your phone model.' }); go(2) }
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const bad: Record<string, string> = {}, form = e.currentTarget
    if (f.name.trim().length < 2) bad.name = 'Please enter your name.'
    if (!mobile) bad.mobile = 'Enter a 10-digit Indian mobile number.'
    setErr(bad)
    const first = Object.keys(bad)[0]
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return }
    moved.current = true; setState('sending')
    try { await submitForm('exchange', { ...f, issues: f.issues.join(', '), mobile: mobile!, company: (form.elements.namedItem('company') as HTMLInputElement).value }); setState('sent') } catch { setState('error') }
  }
  const opt = (on: boolean, label: string, sub: string | null, act: () => void) => <button key={label} type="button" className="opt" aria-pressed={on} onClick={act}><b>{label}</b>{sub && <small>{sub}</small>}</button>
  const issue = (x: string) => put({ issues: f.issues.includes(x) ? f.issues.filter((i) => i !== x) : [...f.issues, x] })

  return (
    <>
      <section className="x-hero"><div className="wrap x-hero-in"><div><h1>Your old phone. Your next upgrade.</h1><p className="lead">Tell us what you have. Bring it to the store. Leave with something better, or simply sell it to us.</p><div className="row"><Button href="#start">Start my enquiry</Button><WaButton message="Hello, I would like to exchange my existing phone. Please guide me through the process.">Chat instead</WaButton></div></div>
        <div className="xpic" aria-hidden="true"><div className="xold" data-drift="6"><Cutout image="iphone-13" alt="" /></div><div className="xnew" data-drift="-6"><Cutout image="iphone-pro-glacier" alt="" /></div></div></div></section>
      <section id="start" className="wrap x-form">
        <div className="panel">
          {state === 'sent' || state === 'error' ? (
            <div ref={top} tabIndex={-1} role={state === 'error' ? 'alert' : 'status'} className="sent">
              {state === 'sent' ? <><h2>We have your details.</h2><p>Send the same details on WhatsApp to start the conversation, then visit us for the inspection.</p></> : <><h2>That did not send.</h2><p>Your answers are still here. Try again, or send them to us on WhatsApp, which works just as well.</p></>}
              <pre>{text}</pre>
              <div className="row"><WaButton message={text}>Send on WhatsApp</WaButton>{state === 'error' ? <button type="button" className="btn btn-line" onClick={() => setState('idle')}><span>Try again</span></button> : <Button to="/store" kind="line">Plan my visit</Button>}</div>
              <p className="fine">{INSPECTION_NOTE}</p>
            </div>
          ) : (
            <>
              <ol className="x-prog">{STEPS.map((s, i) => <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}><button type="button" disabled={i >= step} onClick={() => go(i)}>{s}</button></li>)}</ol>
              <div ref={top} tabIndex={-1} className="x-step" key={step}>
                {step === 0 && <><h2>What phone do you have?</h2><div className="opts">{BRANDS.map(([b, l]) => opt(f.brand === b, l, null, () => pick({ brand: b, model: f.brand === b ? f.model : '' })))}</div></>}
                {step === 1 && <form onSubmit={nextModel} noValidate><h2>Which model?</h2><label htmlFor="model">{f.brand === 'Other' ? 'Brand and model' : 'Model'}</label><input id="model" list="models-list" autoComplete="off" value={f.model} onChange={(e) => put({ model: e.target.value })} placeholder={MODELS[f.brand]?.[f.brand === 'Other' ? 0 : 7] ?? ''} aria-invalid={!!err.model} aria-describedby={err.model ? 'model-e' : undefined} /><datalist id="models-list">{MODELS[f.brand]?.map((m) => <option key={m} value={m} />)}</datalist>{err.model && <p className="err" id="model-e">{err.model}</p>}<p className="fine">Find it in Settings, under About.</p><button className="btn btn-gold"><span>Next</span></button></form>}
                {step === 2 && <><h2>How much storage?</h2><div className="opts small">{STORAGE.map((s) => opt(f.storage === s, s, null, () => pick({ storage: s })))}</div></>}
                {step === 3 && <><h2>What condition is it in?</h2><div className="opts">{CONDITION.map(([c, s]) => opt(f.condition === c, c, s, () => put({ condition: c })))}</div>
                  <fieldset className="issues"><legend>Anything we should know? <small>(optional)</small></legend>{ISSUES.map((x) => <label key={x}><input type="checkbox" checked={f.issues.includes(x)} onChange={() => issue(x)} /><span>{x}</span></label>)}</fieldset>
                  <label htmlFor="details">More details <small>(optional)</small></label><textarea id="details" rows={2} value={f.details} onChange={(e) => put({ details: e.target.value })} />
                  <button type="button" className="btn btn-gold" disabled={!f.condition} onClick={() => go(4)}><span>Next</span></button></>}
                {step === 4 && <form onSubmit={submit} noValidate><h2>How do we reach you?</h2><p className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></p>
                  <fieldset className="intent"><legend>I want to</legend><div className="seg">{(['exchange', 'sell'] as const).map((v) => <label key={v}><input type="radio" name="intent" checked={f.intent === v} onChange={() => put({ intent: v })} /><span>{v === 'sell' ? 'Sell it' : 'Exchange it'}</span></label>)}</div></fieldset>
                  {f.intent === 'exchange' && <><label htmlFor="wants">What would you like next? <small>(optional)</small></label><input id="wants" value={f.wants} onChange={(e) => put({ wants: e.target.value })} placeholder="For example, iPhone 17" /></>}
                  <label htmlFor="xname">Full name</label><input id="xname" name="name" autoComplete="name" value={f.name} onChange={(e) => put({ name: e.target.value })} aria-invalid={!!err.name} aria-describedby={err.name ? 'xname-e' : undefined} />{err.name && <p className="err" id="xname-e">{err.name}</p>}
                  <label htmlFor="xmobile">Mobile number</label><input id="xmobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" value={f.mobile} onChange={(e) => put({ mobile: e.target.value })} aria-invalid={!!err.mobile} aria-describedby={err.mobile ? 'xmobile-e' : undefined} />{err.mobile && <p className="err" id="xmobile-e">{err.mobile}</p>}
                  <p className="fine">This is only an enquiry. You are not agreeing to sell or exchange anything. {INSPECTION_NOTE}</p>
                  <button className="btn btn-gold wide" disabled={state === 'sending'}><span>{state === 'sending' ? 'Sending…' : 'Send my enquiry'}</span></button></form>}
              </div>
            </>
          )}
        </div>
        <aside className="x-side"><h2>{f.model ? `${f.model}` : 'How it works'}</h2>{f.brand ? <dl>{([['Brand', f.brand], ['Storage', f.storage], ['Condition', f.condition], ['Notes', f.issues.join(', ')]] as const).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> : <ol><li>Answer five short questions.</li><li>Send the details on WhatsApp.</li><li>Visit the store for inspection.</li><li>Get your final value and decide.</li></ol>}<p className="fine">We do not show an automatic price, because a phone’s real value depends on its condition.</p></aside>
      </section>
      <section className="wrap x-faq"><Cut text="Good to know" />
        {([['Do you take damaged phones?', 'You can enquire about new, used and damaged devices. All are subject to inspection.'], ['Is my enquiry a commitment?', 'No. Nothing is agreed until you visit the store, see the final value and say yes.'], ['Why can’t I see a price now?', INSPECTION_NOTE], ['What should I do before I come?', 'Back up your data, know your account password, and carry the charger, box and bill if you have them. Ask us which documents you will need.'], ['Which brands do you accept?', 'Enquiries are open for Apple iPhone, Samsung, Google Pixel and other smartphone brands.']] as const).map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </>
  )
}
