import type { CategorySlug } from './products'

export type ModelName = 'iphone' | 'galaxy' | 'pixel' | 'macbook' | 'airpods' | 'watch' | 'ps5' | 'dualsense' | 'ipad' | 'fold' | 'tv'
export type Hero = { label: string; image: string; model: ModelName; tint?: string; hex: string }
export type Category = {
  slug: CategorySlug
  name: string
  card: string
  cardImage: string
  headline: string
  intro: string
  message: string
  /** visual treatment of the hero */
  look: 'studio' | 'wide' | 'air' | 'violet' | 'paper' | 'arena' | 'amber'
  accent: string
  heroes: Hero[]
  scene?: string
  sceneTitle: string
  sceneText: string
  details: [string, string][]
  variants: boolean
  related: CategorySlug[]
}

export const categories: Category[] = [
  {
    slug: 'iphone', name: 'iPhone', card: 'Pro, Pro Max, Air and every everyday model in between.', cardImage: 'iphone-pro-glacier',
    headline: 'More than a phone. An experience.',
    intro: 'Explore the Apple iPhone ecosystem and discover the device that matches your lifestyle.',
    message: 'Hello VB Access The Tech, I am interested in purchasing an iPhone. Please share the available models and prices.',
    look: 'studio', accent: '#d9a93f',
    heroes: [
      { label: 'Burgundy', image: 'iphone-pro-burgundy', model: 'iphone', tint: '#5c1420', hex: '#7a1c2c' },
      { label: 'Glacier', image: 'iphone-pro-glacier', model: 'iphone', tint: '#9fb6c6', hex: '#9fb6c6' },
      { label: 'Silver', image: 'iphone-pro-silver', model: 'iphone', tint: '#d5d6d9', hex: '#d5d6d9' },
      { label: 'Black', image: 'iphone-pro-black', model: 'iphone', tint: '#1b1c1f', hex: '#1b1c1f' },
    ],
    scene: 'macro', sceneTitle: 'Get close to the camera.', sceneText: 'Glass, metal and three lenses. Hold it in store before you decide.',
    details: [['Which size?', 'Pro Max for screen and battery, Pro for one hand, Air for the thinnest feel.'], ['How much storage?', 'If you shoot a lot of video, start at 512GB. For everyday use, 256GB goes a long way.'], ['Trading up?', 'Bring the phone you have. We will inspect it and tell you its exchange value.']],
    variants: true, related: ['airpods', 'apple-watch', 'macbook'],
  },
  {
    slug: 'macbook', name: 'MacBook', card: 'Neo, Air and Pro, for study, work and serious projects.', cardImage: 'macbook-black',
    headline: 'Open it. Get to work.',
    intro: 'From the light MacBook Air to the MacBook Pro, find the one that fits the way you work.',
    message: 'Hello, I am interested in a MacBook. Please share the available models and pricing.',
    look: 'wide', accent: '#7fb0ff',
    heroes: [
      { label: 'Space Black', image: 'macbook-black', model: 'macbook', tint: '#2b2c30', hex: '#3a3b40' },
      { label: 'Silver', image: 'macbook-silver', model: 'macbook', tint: '#cfd1d5', hex: '#d8d9dc' },
      { label: 'Sky Blue', image: 'macbook-sky', model: 'macbook', tint: '#c3d3de', hex: '#b6cbd9' },
    ],
    scene: 'keyboard', sceneTitle: 'Feel every key.', sceneText: 'You will touch the keyboard more than anything else you own. Come and type on it.',
    details: [['Studying?', 'MacBook Neo and MacBook Air keep the bag light and handle notes, calls and coursework.'], ['Creating?', 'MacBook Pro is made for editing, code and large files.'], ['Check before you buy', 'Ask us about keyboard layout, memory and storage. They cannot be upgraded later.']],
    variants: true, related: ['ipad', 'iphone', 'airpods'],
  },
  {
    slug: 'ipad', name: 'iPad', card: 'Pro, Air, mini and the classic iPad.', cardImage: 'ipad-air',
    headline: 'A canvas for everything.',
    intro: 'Sketch, study, stream or work. Pick the iPad size that suits your day.',
    message: 'Hello VB Access The Tech, I am interested in an iPad. Please share the available models and prices.',
    look: 'studio', accent: '#63c0cc',
    heroes: [{ label: 'iPad Air', image: 'ipad-air', model: 'ipad', hex: '#c0cddc' }],
    scene: 'ecosystem', sceneTitle: 'At home on any desk.', sceneText: 'Pair it with a Mac, or let it be the only screen you carry.',
    details: [['For students', 'iPad and iPad Air are easy to carry and good for handwritten notes.'], ['For artists', 'iPad Pro has the best display in the range.'], ['For travel', 'iPad mini fits where a tablet usually does not.']],
    variants: true, related: ['macbook', 'airpods', 'iphone'],
  },
  {
    slug: 'airpods', name: 'AirPods', card: 'Open the case. The room goes quiet.', cardImage: 'airpods-pro',
    headline: 'Open. Listen. Disappear.',
    intro: 'Lift the lid and they connect. Choose the fit that suits your ears and your day.',
    message: 'Hello VB Access The Tech, I am interested in AirPods. Please share the available models and prices.',
    look: 'air', accent: '#e9e6df',
    heroes: [{ label: 'AirPods Pro', image: 'airpods-pro', model: 'airpods', hex: '#f1f1ef' }],
    sceneTitle: 'Three ways to wear them.', sceneText: 'In-ear, open-ear or over-ear. The right fit matters more than the newest name.',
    details: [['In-ear', 'AirPods Pro seal gently for noise cancellation.'], ['Open-ear', 'AirPods rest lightly and let some of the world in.'], ['Over-ear', 'AirPods Max for long, comfortable listening.']],
    variants: true, related: ['iphone', 'apple-watch', 'smart-led'],
  },
  {
    slug: 'apple-watch', name: 'Apple Watch', card: 'Different finishes, straps and sizes.', cardImage: 'watch-gold',
    headline: 'Your day, on your wrist.',
    intro: 'Compare finishes, straps and sizes. A watch is something you should try on.',
    message: 'Hello VB Access The Tech, I am interested in an Apple Watch. Please share the available models and prices.',
    look: 'studio', accent: '#e0c79c',
    heroes: [
      { label: 'Light gold', image: 'watch-gold', model: 'watch', tint: '#e0c79c', hex: '#e0c79c' },
      { label: 'Dark bronze', image: 'watch-series', model: 'watch', tint: '#3a2c22', hex: '#4a3629' },
      { label: 'Ultra titanium', image: 'watch-ultra', model: 'watch', tint: '#b8aa98', hex: '#b8aa98' },
    ],
    sceneTitle: 'Change the strap. Change the watch.', sceneText: 'Sport by day, dressed up by evening. Ask us which straps are in store.',
    details: [['Find your size', 'Try both case sizes. The right one sits flat and does not move.'], ['Works with iPhone', 'Apple Watch needs an iPhone to set up. Tell us which one you use.'], ['Outdoors?', 'Apple Watch Ultra has the toughest case in the range.']],
    variants: true, related: ['iphone', 'airpods', 'ipad'],
  },
  {
    slug: 'samsung', name: 'Samsung', card: 'Galaxy S, Z Fold, Z Flip, A Series and tablets.', cardImage: 'galaxy-ultra-violet',
    headline: 'Unfold what’s possible.',
    intro: 'Galaxy S for power, Fold for space, Flip for your pocket. See them side by side.',
    message: 'Hello VB Access The Tech, I am interested in a Samsung Galaxy phone. Please share the available models and prices.',
    look: 'violet', accent: '#9d8cff',
    heroes: [
      { label: 'Cobalt Violet', image: 'galaxy-ultra-violet', model: 'galaxy', tint: '#4a4684', hex: '#5a55a0' },
      { label: 'Black', image: 'galaxy-ultra-black', model: 'galaxy', tint: '#1d1e22', hex: '#1d1e22' },
      { label: 'Sky Blue', image: 'galaxy-ultra-sky', model: 'galaxy', tint: '#b9d0e6', hex: '#b9d0e6' },
      { label: 'White', image: 'galaxy-ultra-white', model: 'galaxy', tint: '#eceae6', hex: '#eceae6' },
    ],
    scene: 'galaxy', sceneTitle: 'Three shapes. One Galaxy.', sceneText: 'Fold, Flip or Ultra. The best way to choose is to open and close them yourself.',
    details: [['Want the most camera?', 'Look at the S Ultra models first.'], ['Want a bigger screen?', 'Z Fold opens from a phone into a small tablet.'], ['Want better value?', 'Ask about the A Series and earlier S Series phones.']],
    variants: true, related: ['google-pixel', 'iphone', 'smart-led'],
  },
  {
    slug: 'google-pixel', name: 'Google Pixel', card: 'Photography, helpful AI and clean design.', cardImage: 'pixel-olive',
    headline: 'Intelligence meets imagination.',
    intro: 'A camera people love, helpful AI and a calm, clean take on Android.',
    message: 'Hello VB Access The Tech, I am interested in a Google Pixel. Please share the available models and prices.',
    look: 'paper', accent: '#6d7560',
    heroes: [
      { label: 'Olive', image: 'pixel-olive', model: 'pixel', tint: '#6d7560', hex: '#6d7560' },
      { label: 'Canyon', image: 'pixel-canyon', model: 'pixel', tint: '#c99a86', hex: '#c99a86' },
      { label: 'Fog', image: 'pixel-fog', model: 'pixel', tint: '#c9d2d8', hex: '#c9d2d8' },
      { label: 'Obsidian', image: 'pixel-obsidian', model: 'pixel', tint: '#24262a', hex: '#24262a' },
    ],
    scene: 'pixel', sceneTitle: 'Colour, considered.', sceneText: 'Soft finishes that look even better in daylight.',
    details: [['For photographers', 'Take a few shots in store and compare them on the spot.'], ['For AI', 'Some Pixel features depend on region and language. Ask us before you buy.'], ['For value', 'Earlier Pixel models are worth a look too.']],
    variants: true, related: ['samsung', 'iphone', 'airpods'],
  },
  {
    slug: 'gaming', name: 'PlayStation 5', card: 'Consoles, controllers and complete setups.', cardImage: 'ps5',
    headline: 'Level up your world.',
    intro: 'PS5 consoles, DualSense controllers and everything that completes the setup.',
    message: 'Hello, I am interested in the PS5 gaming setup. Please share the available options.',
    look: 'arena', accent: '#4d86ff',
    heroes: [
      { label: 'PS5 console', image: 'ps5', model: 'ps5', hex: '#eceef2' },
      { label: 'DualSense', image: 'dualsense', model: 'dualsense', hex: '#4d86ff' },
    ],
    scene: 'gaming', sceneTitle: 'Build the whole room.', sceneText: 'Console, second controller, big screen. Tell us your space and budget and we will help you plan it.',
    details: [['Disc or Digital?', 'Choose Disc Edition if you buy, borrow or resell physical games.'], ['Playing together?', 'Add a second controller from day one.'], ['Which screen?', 'Ask us about a TV that suits your room.']],
    variants: false, related: ['smart-led', 'airpods', 'samsung'],
  },
  {
    slug: 'smart-led', name: 'Smart LED & Accessories', card: 'Televisions, speakers, wearables and essentials.', cardImage: 'speaker',
    headline: 'Turn the room on.',
    intro: 'Smart televisions, speakers and the accessories that tie everything together.',
    message: 'Hello VB Access The Tech, I am interested in a Smart LED TV or accessories. Please share the available options and prices.',
    look: 'amber', accent: '#ffb45a',
    heroes: [{ label: 'Smart LED TV', image: 'tv', model: 'tv', hex: '#ffb45a' }],
    scene: 'living', sceneTitle: 'Evenings, upgraded.', sceneText: 'Measure your wall, tell us how far you sit, and we will suggest a size.',
    details: [['Pick a size', 'Viewing distance matters more than the biggest number.'], ['Add sound', 'A good speaker changes a room more than you expect.'], ['Finish the job', 'Chargers, cables, cases and mounts. Just ask.']],
    variants: false, related: ['gaming', 'airpods', 'macbook'],
  },
]
export const categoryBySlug = (s: string) => categories.find((c) => c.slug === s)!
