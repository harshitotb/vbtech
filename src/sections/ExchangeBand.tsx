import { Link } from 'react-router'
import { INSPECTION_NOTE } from '../data/business'
import { Cutout } from '../components/Img'
import { Button, Cut } from '../components/ui'

export const BRANDS = ['Apple', 'Samsung', 'Google', 'Other']
/** Slim prompt near the top of the page: pick a brand and the form is already started. */
export const ExchangeStrip = () => (
  <aside className="xstrip"><div className="wrap">
    <p><strong lang="hi-Latn">Purana do, naya lo.</strong> What phone do you have now?</p>
    <div className="row">{BRANDS.map((b) => <Link key={b} className="chip" to={`/exchange?brand=${b}`}>{b === 'Apple' ? 'iPhone' : b === 'Google' ? 'Pixel' : b === 'Other' ? 'Another brand' : b}</Link>)}</div>
  </div></aside>
)
export const ExchangeBand = () => (
  <section className="xband">
    <div className="wrap xband-in">
      <div>
        <Cut text="Your next upgrade starts with your old phone." />
        <p className="lead" data-reveal="">Turn your existing smartphone into an opportunity. Bring it to VB Access The Tech for a professional inspection and exchange valuation.</p>
        <div className="row" data-reveal=""><Button to="/exchange?intent=sell">Sell your phone</Button><Button to="/exchange?intent=exchange" kind="line">Exchange your phone</Button></div>
        <p className="fine" data-reveal="">{INSPECTION_NOTE}</p>
      </div>
      <div className="xpic" aria-hidden="true">
        <div className="xold" data-drift="6"><Cutout image="iphone-13" alt="" /></div><div className="xnew" data-drift="-6"><Cutout image="iphone-pro-orange" alt="" /></div>
      </div>
      <ol className="xsteps" data-reveal-group="">
        <li><h3>Tell us about it</h3><p>Brand, model, storage and condition. It takes about a minute.</p></li>
        <li><h3>Message us</h3><p>Your details open in WhatsApp, ready to send.</p></li>
        <li><h3>Visit for inspection</h3><p>Our team checks the phone and gives you its final value. No obligation.</p></li>
      </ol>
    </div>
  </section>
)
