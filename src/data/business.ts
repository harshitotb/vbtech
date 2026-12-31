/** Single source of truth for everything factual about the store. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://vb-tech.netlify.app').replace(/\/$/, '')

export const business = {
  name: 'VB Access The Tech',
  founders: ['Vishal Tyagi', 'Badal Tyagi'],
  address: 'Near Bank of Baroda, New Gandhi Nagar, Gandhi Nagar, Nehru Nagar III, Nehru Nagar, Ghaziabad, Uttar Pradesh – 201001',
  street: 'Near Bank of Baroda, New Gandhi Nagar, Gandhi Nagar, Nehru Nagar III, Nehru Nagar',
  city: 'Ghaziabad',
  region: 'Uttar Pradesh',
  postcode: '201001',
  phones: ['7827770333', '9990001638'],
  instagram: 'https://www.instagram.com/access_the_tech0/',
  community: 'https://chat.whatsapp.com/Byd2NQblkVfIDjtlgS4GVK',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('VB Access The Tech, New Gandhi Nagar, Nehru Nagar, Ghaziabad, Uttar Pradesh 201001'),
} as const

export const PRICE_NOTE = 'Contact us for current availability and pricing.'
export const INSPECTION_NOTE =
  'Final exchange or purchase value is determined after physical inspection and evaluation by our store team.'
export const DEFAULT_MESSAGE = 'Hello VB Access The Tech, I would like to know more about your products.'

export const prettyPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`
export const whatsapp = (message: string = DEFAULT_MESSAGE, phone: string = business.phones[0]) =>
  `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`
