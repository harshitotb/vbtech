import { Button, Cut, WaButton } from '../components/ui'
import { business, prettyPhone } from '../data/business'
import { Gallery } from '../sections/Gallery'

export default function Store() {
  return (
    <>
      <section className="page-head wrap"><h1>Look for the gold VB.</h1><p className="lead">{business.address}</p><div className="row"><Button href={business.directions}>Get directions</Button><WaButton message="Hello VB Access The Tech, I would like to visit your store. Please share your timings.">Ask for today’s timings</WaButton></div></section>
      <section className="wrap film"><Gallery /></section>
      <section className="wrap visit"><Cut text="Before you come" />
        <ul data-reveal-group=""><li><h3>Message first</h3><p>Tell us the model you want. We will confirm what is in store and the current price.</p></li><li><h3>Bring your old phone</h3><p>Exchanging? Carry its charger, box and bill if you have them. Ask us which documents you will need.</p></li><li><h3>Back up your data</h3><p>Back up photos and chats, and know your account password so you can sign out.</p></li></ul>
        <div className="row">{business.phones.map((p) => <Button key={p} href={`tel:+91${p}`} kind="line">Call {prettyPhone(p)}</Button>)}<Button to="/exchange" kind="text">Start an exchange</Button></div></section>
    </>
  )
}
