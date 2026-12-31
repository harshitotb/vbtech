// Serves dist the way Netlify does: clean URLs, 404.html, and form posts to pages that contain a form.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { createGzip } from 'node:zlib'
import { extname, join, normalize } from 'node:path'

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.glb': 'model/gltf-binary', '.xml': 'application/xml', '.txt': 'text/plain' }
const port = Number(process.env.PORT ?? 4173)
createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)), isFile = (f) => existsSync(f) && statSync(f).isFile()
  let file = ['', '.html', '/index.html'].map((s) => join('dist', path + s)).find(isFile), code = 200
  if (!file) { file = 'dist/404.html'; code = 404 }
  if (req.method === 'POST') { res.writeHead(process.env.FORM_FAIL ? 500 : 200); return void res.end('ok') }
  const zip = /html|js$|css|json|xml|txt/.test(extname(file)) && /gzip/.test(req.headers['accept-encoding'] ?? '')
  res.writeHead(code, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache', ...(zip && { 'Content-Encoding': 'gzip' }) })
  if (zip) createReadStream(file).pipe(createGzip()).pipe(res)
  else createReadStream(file).pipe(res)
}).listen(port, () => console.log(`http://localhost:${port}`))
