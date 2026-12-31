import { Cut, WaButton } from './ui'
const CHECKS: [string, string][] = [
  ['Country of origin', 'Which market was this unit made for?'], ['Network compatibility', 'Will it support your SIM, eSIM and 5G bands?'], ['Warranty cover', 'Manufacturer, seller or none? Get the answer in writing.'],
  ['Charger and accessories', 'Is the plug right for India, and what is in the box?'], ['Regional features', 'Some software and hardware features differ by country.'], ['Condition', 'New, open-box or pre-owned? Look it over in store.'], ['Invoice', 'Ask which GST invoice and documents come with it.'],
]
export function Variants() {
  return (
    <section className="variants wrap">
      <div className="variants-head">
        <Cut text="Global technology. More ways to choose." />
        <p data-reveal="">Some products may be available in Indian and international variants. Both can be a good buy when you know what you are getting. Check these seven things with us first.</p>
        <WaButton message="Hello VB Access The Tech, I would like to understand the difference between Indian and international variants before I buy.">Ask about variants</WaButton>
      </div>
      <ul data-reveal-group="">{CHECKS.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul>
      <div className="warranty" data-reveal="">
        <h3>Three kinds of warranty</h3>
        <dl><div><dt>Official manufacturer warranty</dt><dd>Provided by the brand. Cover can depend on the country the device was sold in.</dd></div><div><dt>Seller warranty</dt><dd>Provided by the shop, on terms agreed at the time of sale.</dd></div><div><dt>No manufacturer warranty</dt><dd>Possible with imported or older devices. We will tell you before you decide.</dd></div></dl>
        <p>Do not assume an international device carries Indian manufacturer warranty. Confirm the exact cover for your unit before paying.</p>
      </div>
    </section>
  )
}
