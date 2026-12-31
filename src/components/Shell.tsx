import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { business, prettyPhone, whatsapp } from '../data/business'
import { categories } from '../data/categories'
import { WaIcon } from './ui'

const NAV = [['/', 'Home'], ['/products', 'Products'], ['/exchange', 'Buy / Sell / Exchange'], ['/about', 'About Us'], ['/store', 'Our Store'], ['/contact', 'Contact']] as const
export const pageMessage = (path: string) =>
  path === '/exchange' ? 'Hello, I would like to exchange my existing phone. Please guide me through the process.' : categories.find((c) => `/${c.slug}` === path)?.message

export const Logo = () => <Link to="/" className="logo" aria-label="VB Access The Tech, home"><img src="/media/vb-logo.webp" width="540" height="290" alt="" /><span>Access The Tech</span></Link>

export function Header() {
  const { pathname } = useLocation(), [open, setOpen] = useState(false), [solid, setSolid] = useState(false), btn = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const f = () => setSolid(scrollY > 40); f()
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('locked'); void import('../motion/engine').then((m) => m.holdScroll(true)).catch(() => {})
    const outside = document.querySelectorAll<HTMLElement>('main, footer, .fab'); outside.forEach((e) => (e.inert = true))
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    addEventListener('keydown', esc)
    return () => { document.documentElement.classList.remove('locked'); void import('../motion/engine').then((m) => m.holdScroll(false)).catch(() => {}); outside.forEach((e) => (e.inert = false)); removeEventListener('keydown', esc) }
  }, [open])
  return (
    <header className={`top ${solid || open ? 'solid' : ''}`}>
      <Logo />
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {NAV.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
        <div className="menu-extra">
          {business.phones.map((p) => <a key={p} href={`tel:+91${p}`}>{prettyPhone(p)}</a>)}
        </div>
      </nav>
      <a className="btn btn-wa top-wa" aria-label="WhatsApp us" href={whatsapp(pageMessage(pathname))} target="_blank" rel="noopener"><WaIcon /><span>WhatsApp</span></a>
      <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i /></button>
    </header>
  )
}

export function Fab() {
  const { pathname } = useLocation()
  return <a className="fab" href={whatsapp(pageMessage(pathname))} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><WaIcon /></a>
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-brand"><Logo /><p>Buy, sell and exchange premium technology in Ghaziabad.</p>
          <a className="btn btn-line" href={business.community} target="_blank" rel="noopener"><span>Join our tech community</span></a></div>
        <nav aria-label="Products"><h2>Products</h2>{categories.map((c) => <Link key={c.slug} to={`/${c.slug}`}>{c.name}</Link>)}</nav>
        <nav aria-label="Store"><h2>Store</h2>{NAV.slice(2).map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}<a href={business.instagram} target="_blank" rel="noopener">Instagram</a></nav>
        <address><h2>Visit us</h2><p>{business.address}</p>{business.phones.map((p) => <a key={p} href={`tel:+91${p}`}>{prettyPhone(p)}</a>)}<a href={business.directions} target="_blank" rel="noopener">Get directions</a></address>
      </div>
      <p className="wrap legal">VB Access The Tech is an independent multi-brand retailer. It is not affiliated with, or authorised by, Apple, Samsung, Google, Sony or any other brand unless stated in writing. Product names and trademarks belong to their owners. Product visuals are illustrative renders, not photographs of store stock.</p>
    </footer>
  )
}
