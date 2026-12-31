import { Link } from 'react-router'
import { Cutout, Img } from '../components/Img'
import { Button, Cut, Slit } from '../components/ui'
import { business, INSPECTION_NOTE } from '../data/business'
import { categories } from '../data/categories'

export default function About() {
  return (
    <div className="about">
      <section className="about-hero wrap"><h1><span>Two brothers.</span> <span>One vision.</span> <span>A world of technology.</span></h1><p className="lead">VB Access The Tech is a premium multi-brand technology store in Ghaziabad, founded and run by {business.founders[0]} and {business.founders[1]}.</p></section>
      <Slit />
      <section className="chapters wrap">
        <article><h2>It started at home</h2><p data-reveal="">Vishal and Badal Tyagi are brothers from Noida’s Sector 106. If you have a brother or a sister, you know how it goes. You argue over small things and agree on the big ones.</p><p data-reveal="">Theirs was technology. What is new, what is worth the money, and what is only good advertising.</p></article>
        <article><h2>Noida to Ghaziabad</h2><p data-reveal="">When the time came to build something of their own, they did it together, and they chose Ghaziabad. A real shop, with a lit sign, a glass door and a counter where you can put your questions down along with your old phone.</p><p data-reveal="">Starting a business with family means your name is on every sale. That changes how you treat people.</p></article>
        <figure className="about-pic" data-mask=""><Img name="store-front" widths={[976, 560]} w={976} h={1128} alt="The VB Access The Tech store in Ghaziabad at night" sizes="(max-width: 900px) 92vw, 60vw" /></figure>
        <article><h2>Why “Access”</h2><p data-reveal="">Good technology can feel out of reach. Prices are confusing, imports are confusing, and nobody likes feeling rushed. The name is the idea: make premium technology easier to reach.</p><p data-reveal="">That means variety, fair pricing, the option to exchange what you already own, and someone who explains things in plain language.</p></article>
      </section>
      <section className="about-uni"><div className="wrap"><Cut text="A whole universe on one counter." /><ul data-reveal-group="">{categories.map((c) => <li key={c.slug}><Link to={`/${c.slug}`}><Cutout image={c.cardImage} alt="" sizes="(max-width: 600px) 40vw, 180px" /><span>{c.name}</span></Link></li>)}</ul></div></section>
      <section className="wrap promise"><Cut text="Buy, sell, exchange. In plain sight." />
        <div data-reveal-group="">
          <div><h3>When you buy</h3><p>Ask whether a device is new or pre-owned, Indian or international, and what warranty it has. You should know all three before you pay.</p></div>
          <div><h3>When you sell or exchange</h3><p>{INSPECTION_NOTE} You are free to say no.</p></div>
          <div><h3>When you are not sure</h3><p>Take your time. Compare two phones side by side, go home and think, then message us.</p></div>
        </div></section>
      <section className="wrap about-shots"><figure data-reveal=""><Img name="store-galaxy" widths={[700]} w={700} h={922} alt="A boxed Samsung Galaxy Ultra in front of the VB sign inside the store" sizes="(max-width: 900px) 92vw, 40vw" /></figure><figure data-reveal=""><Img name="store-inside" widths={[560]} w={560} h={696} alt="The marble counter inside the store" sizes="(max-width: 900px) 92vw, 36vw" /></figure></section>
      <section className="final"><Slit /><div className="wrap"><Cut text="Come and meet us." /><p className="lead">{business.address}</p><div className="row"><Button to="/store">Visit our store</Button><Button to="/contact" kind="line">Contact us</Button></div></div></section>
    </div>
  )
}
