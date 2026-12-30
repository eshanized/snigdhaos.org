export interface SiteSeoOptions {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  breadcrumbs?: Array<{ name: string; path: string }>
}

const SITE_URL = 'https://snigdhaos.org'

export function useSiteSeo(options: SiteSeoOptions) {
  const canonical = `${SITE_URL}${options.path === '/' ? '/' : options.path.replace(/\/$/, '')}`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.path === '/' ? 'Snigdha OS — A more thoughtful way to experience Linux' : `${options.title} — Snigdha OS`,
    ogDescription: options.description,
    ogType: options.type || 'website',
    ogUrl: canonical,
    ogImage: `${SITE_URL}/brand/snigdhaos.svg`,
    twitterTitle: options.path === '/' ? 'Snigdha OS — A more thoughtful way to experience Linux' : `${options.title} — Snigdha OS`,
    twitterDescription: options.description,
    twitterImage: `${SITE_URL}/brand/snigdhaos.svg`,
    ...(options.publishedTime ? { articlePublishedTime: options.publishedTime } : {}),
    ...(options.modifiedTime ? { articleModifiedTime: options.modifiedTime } : {}),
  })

  const scripts: Array<{ type: 'application/ld+json'; innerHTML: string }> = []
  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    scripts.push({
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: options.breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      }),
    })
  }

  useHead({
    titleTemplate: options.path === '/' ? '%s' : '%s — Snigdha OS',
    link: [{ rel: 'canonical', href: canonical }],
    ...(scripts.length > 0 ? { script: scripts } : {}),
  })
}
