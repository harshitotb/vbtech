import { Button } from '../components/ui'
export default function NotFound() {
  return <section className="page-head wrap nf"><h1>This page is not in stock.</h1><p className="lead">The address may be old or mistyped. Everything else is where it should be.</p><div className="row"><Button to="/products">Browse products</Button><Button to="/" kind="line">Go home</Button></div></section>
}
