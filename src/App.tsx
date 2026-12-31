import { Component, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Fab, Footer, Header } from './components/Shell'
import { categories } from './data/categories'
import { meta, structuredData } from './data/seo'
import { SITE_URL } from './data/business'
import About from './pages/About'
import Category from './pages/Category'
import Contact from './pages/Contact'
import Exchange from './pages/Exchange'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Products from './pages/Products'
import Store from './pages/Store'

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <section className="page-head wrap"><h1>Something went wrong.</h1><p className="lead">Please reload the page, or call us on <a href="tel:+917827770333">+91 78277 70333</a>.</p></section> : this.props.children
  }
}
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function App() {
  const loc = useLocation(), path = loc.pathname.replace(/\/$/, '') || '/', main = useRef<HTMLElement>(null), first = useRef(true)
  useIso(() => {
    if (first.current) return
    const m = meta[path] ?? meta['/404'], set = (s: string, v: string) => document.querySelector(s)?.setAttribute('content', v)
    document.title = m.title; set('meta[name=description]', m.description); set('meta[property="og:title"]', m.title); set('meta[property="og:url"]', SITE_URL + path)
    document.querySelector('link[rel=canonical]')?.setAttribute('href', SITE_URL + path)
    const ld = document.getElementById('ld'); if (ld) ld.textContent = structuredData(path)
  }, [path])
  useEffect(() => {
    let gone = false, undo = () => {}
    const fresh = !first.current; first.current = false
    const root = document.documentElement
    if (fresh) { scrollTo(0, 0); main.current?.focus({ preventScroll: true }) }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('motion'); return }
    import('./motion/engine').then((m) => { if (gone || !main.current) return; if (fresh && !loc.hash) m.toTop(); undo = m.mountPage(main.current); root.classList.add('moving') }).catch(() => root.classList.remove('motion'))
    return () => { gone = true; undo() }
  }, [path, loc.hash])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} key={path} className="page">
        <Boundary>
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            {categories.map((c) => <Route key={c.slug} path={`/${c.slug}`} element={<Category key={c.slug} slug={c.slug} />} />)}
            <Route path="/exchange" element={<Exchange />} />
            <Route path="/about" element={<About />} />
            <Route path="/store" element={<Store />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Boundary>
      </main>
      <Footer />
      <Fab />
    </>
  )
}
