// Turns the client build into one real HTML file per route, plus sitemap, robots and 404.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, headFor, routes, SITE_URL } = await import(pathToFileURL('.ssr/entry-server.js').href)
const shell = await readFile('dist/index.html', 'utf8')
// Preload the two latin fonts so headings do not reflow
const fonts = (await readdir('dist/assets')).filter((f) => /^(sora|manrope)-latin-wght-normal.*woff2$/.test(f)).map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ')
for (const route of [...routes, '/404']) {
  const html = shell.replace('<!--head-->', () => `${fonts}\n    ${headFor(route)}`).replace('<!--app-->', () => render(route))
  // dist/iphone.html is served by Netlify at /iphone with no trailing-slash redirect
  const file = route === '/' ? 'dist/index.html' : `dist${route}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}
const day = new Date().toISOString().slice(0, 10)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /__forms.html\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
await rm('.ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} routes for ${SITE_URL}`)
