// Runs after `vite build`:
//  1. dist/404.html  – copy of the SPA shell. Vercel serves it WITH status 404
//     for every URL that vercel.json does not rewrite (real 404s, no soft 404).
//  2. dist/sitemap.xml – generated from the routes and the service/team data.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const SITE = 'https://www.talio.dk'

copyFileSync(resolve(root, 'dist/index.html'), resolve(root, 'dist/404.html'))

const slugs = (file) =>
  [...readFileSync(resolve(root, file), 'utf8').matchAll(/^\s{4}slug: '([a-z0-9-]+)'/gm)].map((m) => m[1])

const services = slugs('src/data/services.ts')
const team = slugs('src/data/team.ts')
const posts = slugs('src/data/blog.ts')

const urls = [
  ['/', '1.0'],
  ['/services', '0.8'],
  ...services.map((s) => [`/services/${s}`, s === 'bogholder-til-haandvaerkere' ? '0.9' : '0.8']),
  ['/om-os', '0.6'],
  ...team.map((s) => [`/team/${s}`, '0.5']),
  ['/blog', '0.6'],
  ...posts.map((s) => [`/blog/${s}`, '0.6']),
  ['/kontakt', '0.6'],
  ['/book-samtale', '0.6'],
  ['/privatlivspolitik', '0.2'],
  ['/handelsbetingelser', '0.2'],
  ['/cookiepolitik', '0.2'],
]
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, prio]) => `  <url><loc>${SITE}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod><priority>${prio}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(resolve(root, 'dist/sitemap.xml'), xml)
console.log(`postbuild: 404.html + sitemap.xml (${urls.length} URLs)`)
