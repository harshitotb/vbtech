# VB Access The Tech

Website for VB Access The Tech, a multi-brand technology store in Ghaziabad. React, Vite, Three.js, GSAP ScrollTrigger and Lenis. Every route is pre-rendered to HTML at build time.

Live: https://vb-tech.netlify.app

## Run it

```bash
npm install
npm run dev       # local development
npm run build     # type check, build and pre-render to dist/
npm run check     # links, images, metadata and structured data in dist/
npm run preview   # serve dist/ the way Netlify does
```

Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`, Node 22.

## Change things

| What | Where |
| --- | --- |
| Phone numbers, address, founders, WhatsApp community | `src/data/business.ts` |
| Products, storage, colours, prices, availability | `src/data/products.ts` |
| Category page text and WhatsApp messages | `src/data/categories.ts` |
| Page titles, descriptions, structured data | `src/data/seo.ts` |

To show a price, add `price: '₹00,000'` to a product. Without one, the card says "Contact us for current availability and pricing."

**Custom domain:** set `VITE_SITE_URL` in Netlify (Site configuration > Environment variables) and redeploy. Canonical links, the sitemap and social previews follow it.

**Forms:** `enquiry` and `exchange` use Netlify Forms and are declared in `public/__forms.html`. Form detection must be switched on in Netlify (Site configuration > Forms). Add an email notification there to be told about new enquiries.

## How the 3D works

- `src/three/showroom.ts` is the home page stage, `viewer.ts` the draggable product viewer, `globe.ts` the contact page Earth.
- `src/hooks/useTier.ts` picks the experience. Capable desktops run live 3D. Phones and lighter devices get pre-rendered films and stills. Reduced-motion visitors get stills.
- `src/motion/engine.ts` holds all scroll animation. Sections opt in with data attributes.
- Product models and renders are original, unbranded illustrations made with the Blender scripts in `tools/render`. They are not photographs of store stock.

Earth textures: NASA Visible Earth, via the `three-globe` package.
