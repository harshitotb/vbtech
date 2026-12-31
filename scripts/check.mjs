// Static checks on dist: routes, links, assets, metadata and form fields. Run after `npm run build`.
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const errors = [], titles = new Map(), bad = (page, m) => errors.push(`${page}: ${m}`)
const pages = readdirSync('dist').filter((f) => f.endsWith('.html') && f !== '__forms.html')
const has = (p) => p === '/' || existsSync(`dist${p}`) || existsSync(`dist${p}.html`)
const ids = Object.fromEntries(pages.map((f) => [f === 'index.html' ? '/' : `/${f.slice(0, -5)}`, new Set([...readFileSync(`dist/${f}`, 'utf8').matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))]))
for (const f of pages) {
  const html = readFileSync(`dist/${f}`, 'utf8'), here = f === 'index.html' ? '/' : `/${f.slice(0, -5)}`
  const title = html.match(/<title>(.*?)<\/title>/)?.[1], desc = html.match(/name="description" content="(.*?)"/)?.[1]
  if (!title || titles.has(title)) bad(f, `missing or repeated title: ${title}`)
  titles.set(title, f)
  if (!desc || desc.length > 170) bad(f, `description length ${desc?.length}`)
  if ((html.match(/<h1/g) ?? []).length !== 1) bad(f, 'needs exactly one h1')
  if (f !== '404.html') { try { JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]) } catch { bad(f, 'invalid structured data') } }
  for (const [, tag] of html.matchAll(/<(img[^>]*)>/g)) if (!/ alt="/.test(tag)) bad(f, `image without alt: ${tag.slice(0, 80)}`)
  for (const [, u] of html.matchAll(/(?:src|href|poster)="(\/[^"]*)"/g)) {
    const [path, hash] = u.replace(/&amp;/g, '&').split('?')[0].split('#')
    if (!has(path)) bad(f, `broken link ${u}`)
    else if (hash && ids[path] && !ids[path].has(hash)) bad(f, `missing anchor ${u}`)
  }
  for (const [, h] of html.matchAll(/href="#([^"]+)"/g)) if (!ids[here].has(h)) bad(f, `missing anchor #${h}`)
  for (const [, set] of html.matchAll(/srcSet="([^"]+)"/gi)) for (const s of set.split(', ')) if (!has(s.split(' ')[0])) bad(f, `missing image ${s}`)
  for (const [, u] of html.matchAll(/href="https:\/\/wa\.me\/([^"]+)"/g)) if (!/^91(7827770333|9990001638)\?text=.+/.test(u)) bad(f, `odd WhatsApp link ${u}`)
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }
console.log(`${pages.length} pages checked, no problems found`)
