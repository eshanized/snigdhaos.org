#!/usr/bin/env node
// Submit every URL in the live sitemap to the IndexNow network
// (Bing, Yandex, and other participating search engines).
// Key file: public/1ee529dc048b59138ef5872c428748cf.txt (served at site root).

const HOST = 'snigdhaos.org'
const KEY = '1ee529dc048b59138ef5872c428748cf'
const SITEMAP_URL = `https://${HOST}/sitemap.xml`

async function main() {
  const res = await fetch(SITEMAP_URL)
  if (!res.ok) throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`)
  const xml = await res.text()
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())
  if (urlList.length === 0) throw new Error('No <loc> URLs found in sitemap')

  const submit = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList,
    }),
  })

  console.log(`[indexnow] submitted ${urlList.length} URLs -> HTTP ${submit.status}`)
  if (!submit.ok) {
    console.error(await submit.text())
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(`[indexnow] ${err.message}`)
  process.exit(1)
})
