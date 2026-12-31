/**
 * Product catalogue. Edit this file to update the site.
 *
 * - `price` and `available` are optional. Leave them out and the card shows
 *   "Contact us for current availability and pricing." Add e.g. price: '₹00,000'
 *   only when the store has confirmed it.
 * - `image` is the name of a render in public/media (c-<image>-520.webp/.avif).
 * - Colours and storage are the manufacturer's options, not a statement of stock.
 */
export type Colour = [name: string, hex: string]
export type Product = {
  id: string
  name: string
  image: string
  storage?: string[]
  colours?: Colour[]
  note?: string
  price?: string
  available?: boolean
}
export type CategorySlug =
  | 'iphone' | 'macbook' | 'ipad' | 'airpods' | 'apple-watch' | 'samsung' | 'google-pixel' | 'gaming' | 'smart-led'

const G = (...n: number[]) => n.map((x) => (x >= 1024 ? `${x / 1024}TB` : `${x}GB`))

export const products: Record<CategorySlug, Product[]> = {
  iphone: [
    { id: 'iphone-18-pro-max', name: 'iPhone 18 Pro Max', image: 'iphone-pro-burgundy', storage: G(256, 512, 1024, 2048), colours: [['Burgundy', '#5c1420'], ['Glacier', '#9fb6c6'], ['Silver', '#d5d6d9'], ['Black', '#1b1c1f']] },
    { id: 'iphone-18-pro', name: 'iPhone 18 Pro', image: 'iphone-pro-glacier', storage: G(256, 512, 1024, 2048), colours: [['Burgundy', '#5c1420'], ['Glacier', '#9fb6c6'], ['Silver', '#d5d6d9'], ['Black', '#1b1c1f']] },
    { id: 'iphone-duo', name: 'iPhone Duo', image: 'iphone-duo', storage: G(256, 512, 1024, 2048), colours: [['Night Sky', '#20243a'], ['Star White', '#e9e8e4']], note: 'Apple’s folding iPhone' },
    { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', image: 'iphone-pro-orange', storage: G(256, 512, 1024, 2048), colours: [['Cosmic Orange', '#c8562a'], ['Deep Blue', '#2a3a5c'], ['Silver', '#d5d6d9']] },
    { id: 'iphone-17-pro', name: 'iPhone 17 Pro', image: 'iphone-pro-deepblue', storage: G(256, 512, 1024), colours: [['Cosmic Orange', '#c8562a'], ['Deep Blue', '#2a3a5c'], ['Silver', '#d5d6d9']] },
    { id: 'iphone-air', name: 'iPhone Air', image: 'iphone-air-sky', storage: G(256, 512, 1024), colours: [['Sky Blue', '#c6dcec'], ['Light Gold', '#eadfc6'], ['Cloud White', '#f2f1ee'], ['Space Black', '#1b1c1f']] },
    { id: 'iphone-17', name: 'iPhone 17', image: 'iphone-17', storage: G(256, 512), colours: [['Lavender', '#cdbfe6'], ['Sage', '#b3c0a0'], ['Mist Blue', '#a9bfd8'], ['White', '#f2f1ee'], ['Black', '#1b1c1f']] },
    { id: 'iphone-17e', name: 'iPhone 17e', image: 'iphone-17e', storage: G(256, 512), colours: [['Soft Pink', '#f3d5d8'], ['White', '#f2f1ee'], ['Black', '#1b1c1f']] },
    { id: 'iphone-16-pro', name: 'iPhone 16 Pro and Pro Max', image: 'iphone-16-pro', storage: G(128, 256, 512, 1024), colours: [['Desert Titanium', '#c4a78c'], ['Natural Titanium', '#b5aea3'], ['White Titanium', '#eeece7'], ['Black Titanium', '#38373a']], note: 'Pro Max starts at 256GB' },
    { id: 'iphone-16', name: 'iPhone 16 and 16 Plus', image: 'iphone-16', storage: G(128, 256, 512), colours: [['Ultramarine', '#5a72d8'], ['Teal', '#9cc7c4'], ['Pink', '#efb0d6'], ['White', '#f2f1ee'], ['Black', '#2b2c2f']] },
    { id: 'iphone-15-pro', name: 'iPhone 15 Pro and Pro Max', image: 'iphone-15-pro', storage: G(128, 256, 512, 1024), colours: [['Natural Titanium', '#a49c90'], ['Blue Titanium', '#3c4557'], ['White Titanium', '#eeece7'], ['Black Titanium', '#38373a']], note: 'Pro Max starts at 256GB' },
    { id: 'iphone-15', name: 'iPhone 15 and 15 Plus', image: 'iphone-15', storage: G(128, 256, 512), colours: [['Pink', '#f2cdd2'], ['Yellow', '#eee3b4'], ['Green', '#cfdcc7'], ['Blue', '#cfdbe4'], ['Black', '#3a3c3f']] },
    { id: 'iphone-14-pro', name: 'iPhone 14 Pro and Pro Max', image: 'iphone-14-pro', storage: G(128, 256, 512, 1024), colours: [['Deep Purple', '#4c4258'], ['Gold', '#eadbbf'], ['Silver', '#eeeeec'], ['Space Black', '#36363a']] },
    { id: 'iphone-14', name: 'iPhone 14 and 14 Plus', image: 'iphone-14', storage: G(128, 256, 512), colours: [['Blue', '#a9c0d8'], ['Purple', '#ddd4e6'], ['Midnight', '#23272e'], ['Starlight', '#f3eee4']] },
    { id: 'iphone-13', name: 'iPhone 13 and earlier', image: 'iphone-13', note: 'Tell us the model you want and we will check' },
  ],
  macbook: [
    { id: 'macbook-neo', name: 'MacBook Neo 13-inch', image: 'macbook-citrus', storage: G(256, 512), colours: [['Citrus', '#dfe08a'], ['Blush', '#eccac8'], ['Indigo', '#4d5578'], ['Silver', '#d8d9dc']] },
    { id: 'macbook-air-13', name: 'MacBook Air 13-inch', image: 'macbook-sky', colours: [['Sky Blue', '#c3d3de'], ['Midnight', '#22272f'], ['Starlight', '#e8dfcf'], ['Silver', '#d8d9dc']], note: 'M5 and earlier generations' },
    { id: 'macbook-air-15', name: 'MacBook Air 15-inch', image: 'macbook-midnight', colours: [['Midnight', '#22272f'], ['Sky Blue', '#c3d3de'], ['Starlight', '#e8dfcf'], ['Silver', '#d8d9dc']], note: 'M5 and earlier generations' },
    { id: 'macbook-pro-14', name: 'MacBook Pro 14-inch', image: 'macbook-black', colours: [['Space Black', '#2b2c30'], ['Silver', '#d8d9dc']], note: 'M6, M5 Pro, M5 Max and earlier' },
    { id: 'macbook-pro-16', name: 'MacBook Pro 16-inch', image: 'macbook-silver', colours: [['Silver', '#d8d9dc'], ['Space Black', '#2b2c30']], note: 'M5 Pro, M5 Max and earlier' },
  ],
  ipad: [
    { id: 'ipad-pro', name: 'iPad Pro 11 and 13-inch', image: 'ipad-pro', storage: G(256, 512, 1024, 2048), colours: [['Space Black', '#2e2f33'], ['Silver', '#d8d9dc']], note: 'M5 and earlier generations' },
    { id: 'ipad-air', name: 'iPad Air 11 and 13-inch', image: 'ipad-air', storage: G(128, 256, 512, 1024), colours: [['Blue', '#c0cddc'], ['Purple', '#cfc6dc'], ['Starlight', '#e8dfcf'], ['Space Grey', '#6a6b70']], note: 'M4 and earlier generations' },
    { id: 'ipad-mini', name: 'iPad mini', image: 'ipad-mini', storage: G(128, 256, 512), note: 'The pocketable one' },
    { id: 'ipad', name: 'iPad', image: 'ipad', storage: G(128, 256, 512), colours: [['Blue', '#6f94cf'], ['Pink', '#e08a9c'], ['Yellow', '#ecd56a'], ['Silver', '#d8d9dc']] },
  ],
  airpods: [
    { id: 'airpods-pro', name: 'AirPods Pro', image: 'airpods-pro', note: 'In-ear fit with silicone tips and active noise cancellation' },
    { id: 'airpods-5', name: 'AirPods 5', image: 'airpods', note: 'Open-ear fit. Ask about the wireless charging case' },
    { id: 'airpods-max', name: 'AirPods Max', image: 'airpods-max', note: 'Over-ear, for long listening' },
  ],
  'apple-watch': [
    { id: 'watch-series', name: 'Apple Watch Series 12', image: 'watch-series', storage: ['42mm', '46mm'], colours: [['Dark Bronze', '#4a3629'], ['Light Gold', '#e0c79c'], ['Black', '#1b1c1f'], ['Space Grey', '#6a6b70']], note: 'Aluminium finishes shown. Also in titanium and ceramic' },
    { id: 'watch-ultra', name: 'Apple Watch Ultra', image: 'watch-ultra', colours: [['Natural Titanium', '#b8aa98'], ['Black Titanium', '#2b2b2d']], note: 'Built for the outdoors' },
    { id: 'watch-se', name: 'Apple Watch SE', image: 'watch-se', note: 'The essentials, for less' },
    { id: 'watch-earlier', name: 'Earlier Series models', image: 'watch-gold', note: 'Tell us the size and finish you prefer' },
  ],
  samsung: [
    { id: 'galaxy-s26-ultra', name: 'Galaxy S26 Ultra', image: 'galaxy-ultra-violet', storage: G(256, 512, 1024), colours: [['Cobalt Violet', '#4a4684'], ['Black', '#1d1e22'], ['Sky Blue', '#b9d0e6'], ['White', '#eceae6']] },
    { id: 'galaxy-s26', name: 'Galaxy S26 and S26+', image: 'galaxy-s', storage: G(256, 512), colours: [['Sky Blue', '#b9d0e6'], ['Cobalt Violet', '#4a4684'], ['Black', '#1d1e22'], ['White', '#eceae6']], note: 'Colours vary by model' },
    { id: 'galaxy-z-fold8-ultra', name: 'Galaxy Z Fold8 Ultra', image: 'galaxy-fold-ultra', colours: [['Graphite', '#38343f'], ['Violet Shadow', '#5a4f7a']], note: 'Large folding display' },
    { id: 'galaxy-z-fold8', name: 'Galaxy Z Fold8', image: 'galaxy-fold', storage: G(256, 512, 1024), colours: [['Lavender', '#a79cc4'], ['Graphite', '#38343f'], ['Cream', '#ece4d4']] },
    { id: 'galaxy-z-flip8', name: 'Galaxy Z Flip8', image: 'galaxy-flip', colours: [['Pink', '#e8b4c0'], ['Mint', '#bfe0d0']], note: 'Folds to pocket size' },
    { id: 'galaxy-s-earlier', name: 'Galaxy S23, S24 and S25 Ultra', image: 'galaxy-old', storage: G(256, 512, 1024), note: 'Earlier flagships' },
    { id: 'galaxy-a', name: 'Galaxy A Series', image: 'galaxy-a', note: 'Everyday Galaxy phones' },
    { id: 'galaxy-tab', name: 'Galaxy Tab', image: 'galaxy-tab', note: 'Tell us the size and storage you need' },
  ],
  'google-pixel': [
    { id: 'pixel-11-pro-xl', name: 'Pixel 11 Pro XL', image: 'pixel-olive', storage: G(256, 512), colours: [['Olive', '#6d7560'], ['Canyon', '#c99a86'], ['Fog', '#c9d2d8'], ['Obsidian', '#24262a']] },
    { id: 'pixel-11-pro', name: 'Pixel 11 Pro', image: 'pixel-canyon', storage: G(256, 512), colours: [['Canyon', '#c99a86'], ['Olive', '#6d7560'], ['Fog', '#c9d2d8'], ['Obsidian', '#24262a']] },
    { id: 'pixel-11', name: 'Pixel 11', image: 'pixel-pistachio', storage: G(256, 512), colours: [['Pistachio', '#c4d6a8'], ['Hibiscus', '#d8536b'], ['Frost', '#dfe5ee'], ['Obsidian', '#24262a']] },
    { id: 'pixel-earlier', name: 'Pixel 10 series and earlier', image: 'pixel-obsidian', note: 'Including Pixel 10 Pro XL. Tell us what you want' },
  ],
  gaming: [
    { id: 'ps5-disc', name: 'PlayStation 5 Disc Edition', image: 'ps5', note: 'Plays discs and digital games' },
    { id: 'ps5-digital', name: 'PlayStation 5 Digital Edition', image: 'ps5', note: 'Digital games only' },
    { id: 'dualsense', name: 'DualSense controller', image: 'dualsense', note: 'Ask which colours are in store' },
    { id: 'extra-controllers', name: 'Second and spare controllers', image: 'dualsense-black', note: 'For couch co-op' },
    { id: 'ps5-setup', name: 'Complete PS5 setup', image: 'tv', note: 'Console, controllers, display and accessories' },
  ],
  'smart-led': [
    { id: 'smart-tv', name: 'Smart LED televisions', image: 'tv', note: 'Tell us your room and preferred screen size' },
    { id: 'speakers', name: 'Speakers and audio', image: 'speaker', note: 'Ask about Marshall and other brands' },
    { id: 'wearables', name: 'Wearables', image: 'watch-series', note: 'Smartwatches and more' },
    { id: 'accessories', name: 'Chargers, cases and accessories', image: 'airpods', note: 'For the device you already own' },
  ],
}
