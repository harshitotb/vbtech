import { business, SITE_URL } from './business'
import { categories } from './categories'
import { products } from './products'

export type Meta = { title: string; description: string; image?: string }
const cat = (slug: string, title: string, description: string, image: string): [string, Meta] => [`/${slug}`, { title, description, image }]

export const meta: Record<string, Meta> = {
  '/': { title: 'VB Access The Tech | iPhone, MacBook, Samsung & PS5 in Ghaziabad', description: 'Buy, sell and exchange phones and premium tech in Ghaziabad. iPhone, MacBook, Samsung Galaxy, Google Pixel and PS5 at VB Access The Tech, Nehru Nagar.' },
  '/products': { title: 'All Products | VB Access The Tech, Ghaziabad', description: 'Browse iPhone, MacBook, iPad, AirPods, Apple Watch, Samsung, Google Pixel, PS5 and smart LED TVs, then ask for today’s price on WhatsApp.' },
  ...Object.fromEntries([
    cat('iphone', 'iPhone Shop in Ghaziabad | VB Access The Tech', 'Explore iPhone Pro, Pro Max, Air and standard models in Ghaziabad. Ask for current price and availability on WhatsApp, or exchange your old phone.', 'macro'),
    cat('macbook', 'MacBook Shop in Ghaziabad | Air, Pro & Neo | VB Access The Tech', 'Compare MacBook Air, MacBook Pro and MacBook Neo in Ghaziabad. Get current models and pricing from VB Access The Tech on WhatsApp.', 'keyboard'),
    cat('ipad', 'iPad in Ghaziabad | Pro, Air & mini | VB Access The Tech', 'Find the right iPad in Ghaziabad. iPad Pro, iPad Air, iPad mini and iPad, with personal help from the VB Access The Tech team.', 'ecosystem'),
    cat('airpods', 'AirPods in Ghaziabad | VB Access The Tech', 'AirPods, AirPods Pro and AirPods Max in Ghaziabad. Ask VB Access The Tech for current availability and pricing.', 'ecosystem'),
    cat('apple-watch', 'Apple Watch in Ghaziabad | VB Access The Tech', 'See Apple Watch sizes, finishes and straps in Ghaziabad. Ask for current models and pricing on WhatsApp.', 'universe'),
    cat('samsung', 'Samsung Phone Shop in Ghaziabad | Galaxy S, Fold & Flip', 'Samsung Galaxy S, Z Fold, Z Flip, A Series and tablets at VB Access The Tech, Ghaziabad. Ask for current pricing or exchange your old phone.', 'galaxy'),
    cat('google-pixel', 'Google Pixel in Ghaziabad | VB Access The Tech', 'Google Pixel and Pixel Pro phones in Ghaziabad. Check Indian and international variants, availability and pricing with our team.', 'pixel'),
    cat('gaming', 'PS5 Shop in Ghaziabad | Consoles & Controllers | VB Access The Tech', 'PlayStation 5 Disc and Digital Edition, DualSense controllers and complete PS5 setups in Ghaziabad. Ask for current options and prices.', 'gaming'),
    cat('smart-led', 'Smart LED TV & Accessories in Ghaziabad | VB Access The Tech', 'Smart LED televisions, speakers, wearables and accessories at VB Access The Tech, Nehru Nagar, Ghaziabad.', 'living'),
  ]),
  '/exchange': { title: 'Old Phone Exchange in Ghaziabad | Sell or Exchange iPhone & Android', description: 'Sell or exchange your used iPhone, Samsung, Pixel or other phone in Ghaziabad. Send the details, visit for inspection and get your final value.' },
  '/about': { title: 'Our Story | Two Brothers, One Vision | VB Access The Tech', description: 'How brothers Vishal Tyagi and Badal Tyagi went from Noida Sector 106 to building VB Access The Tech in Ghaziabad.' },
  '/store': { title: 'Visit Our Store in Nehru Nagar, Ghaziabad | VB Access The Tech', description: 'See inside VB Access The Tech, near Bank of Baroda, New Gandhi Nagar, Ghaziabad. Get directions, call or message us before you visit.' },
  '/contact': { title: 'Contact & Directions | VB Access The Tech, Ghaziabad', description: 'Call 7827770333 or 9990001638, message us on WhatsApp, send an enquiry or get directions to VB Access The Tech in Ghaziabad.' },
  '/404': { title: 'Page not found | VB Access The Tech', description: 'This page does not exist.' },
}
export const routes = Object.keys(meta).filter((r) => r !== '/404')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function structuredData(path: string) {
  const store = {
    '@type': 'ElectronicsStore', '@id': `${SITE_URL}/#store`, name: business.name, url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`, image: [`${SITE_URL}/media/store-front-976.webp`, `${SITE_URL}/og/home.jpg`],
    telephone: business.phones.map((p) => `+91${p}`), sameAs: [business.instagram],
    address: { '@type': 'PostalAddress', streetAddress: business.street, addressLocality: business.city, addressRegion: business.region, postalCode: business.postcode, addressCountry: 'IN' },
    hasMap: business.directions, areaServed: 'Ghaziabad',
    founder: business.founders.map((name) => ({ '@type': 'Person', name })),
  }
  const graph: object[] = [store]
  if (path === '/') graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: business.name, publisher: { '@id': store['@id'] } })
  else graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: meta[path]?.title.split(' | ')[0], item: SITE_URL + path }] })
  const c = categories.find((x) => `/${x.slug}` === path)
  // Product schema needs a real price or review. Add offers here once prices are published.
  if (c) graph.push({ '@type': 'ItemList', name: `${c.name} models`, itemListElement: products[c.slug].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}${path}#${p.id}` })) })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

export function headFor(path: string) {
  const m = meta[path] ?? meta['/404'], url = SITE_URL + path, img = `${SITE_URL}/og/${m.image ?? 'home'}.jpg`
  return [
    `<title>${esc(m.title)}</title>`, `<meta name="description" content="${esc(m.description)}">`,
    path === '/404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">', `<meta property="og:site_name" content="${business.name}">`, '<meta property="og:locale" content="en_IN">',
    `<meta property="og:title" content="${esc(m.title)}">`, `<meta property="og:description" content="${esc(m.description)}">`, `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">',
    path === '/404' ? '' : `<script type="application/ld+json" id="ld">${structuredData(path)}</script>`,
  ].filter(Boolean).join('\n    ')
}
