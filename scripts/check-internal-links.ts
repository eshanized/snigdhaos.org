import { readdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const PUBLIC_DIR = resolve('.output/public')
const BASE_PREFIX = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/+$/, '')

function stripBase(href: string): string {
  if (!BASE_PREFIX) return href
  if (href === BASE_PREFIX) return '/'
  if (href.startsWith(`${BASE_PREFIX}/`)) return href.slice(BASE_PREFIX.length)
  return href
}

async function walkHtml(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)))
    } else if (entry.name.endsWith('.html')) {
      files.push(full)
    }
  }
  return files
}

function targetExists(rawHref: string): boolean {
  const clean = stripBase(rawHref.split('#')[0]!.split('?')[0]!)
  if (!clean || clean === '/') return existsSync(join(PUBLIC_DIR, 'index.html'))
  if (clean.startsWith('/_nuxt/') || clean.startsWith('/brand/') || clean.endsWith('.svg') || clean.endsWith('.xml') || clean.endsWith('.txt')) {
    return existsSync(join(PUBLIC_DIR, clean.slice(1)))
  }
  const normalized = clean.replace(/^\/+/, '').replace(/\/+$/, '')
  return (
    existsSync(join(PUBLIC_DIR, normalized, 'index.html')) ||
    existsSync(join(PUBLIC_DIR, `${normalized}.html`)) ||
    existsSync(join(PUBLIC_DIR, normalized))
  )
}

async function main() {
  if (!existsSync(PUBLIC_DIR)) {
    console.error(`[check-links] Output directory not found: ${PUBLIC_DIR}. Run pnpm run generate first.`)
    process.exit(1)
  }

  const htmlFiles = await walkHtml(PUBLIC_DIR)
  const broken: Array<{ file: string; href: string }> = []
  const hrefRe = /href="(\/[^"]*)"/g

  for (const file of htmlFiles) {
    const content = await readFile(file, 'utf8')
    for (const match of content.matchAll(hrefRe)) {
      const href = match[1]!
      if (href.startsWith('//')) continue
      if (stripBase(href).startsWith('/_payload.json')) continue
      if (!targetExists(href)) {
        broken.push({ file: file.replace(PUBLIC_DIR, ''), href })
      }
    }
  }

  if (broken.length > 0) {
    console.error(`[check-links] Found ${broken.length} broken internal link(s):`)
    for (const b of broken) console.error(`  ${b.file} -> ${b.href}`)
    process.exit(1)
  }

  console.log(`[check-links] OK — checked ${htmlFiles.length} prerendered HTML files with 0 broken internal links.`)
}

main()
