export interface SiteSeoOptions {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  publishedTime?: string
  modifiedTime?: string
  breadcrumbs?: Array<{ name: string; path: string }>
}

export function useSiteSeo(options: SiteSeoOptions) {
  const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://snigdhaos.org').replace(/\/+$/, '')
  const canonical = `${siteUrl}${options.path === '/' ? '/' : options.path.replace(/\/$/, '')}`
  const socialImage = options.image
    ? (options.image.startsWith('http') ? options.image : `${siteUrl}${options.image.startsWith('/') ? '' : '/'}${options.image}`)
    : `${siteUrl}/og/snigdhaos.jpg`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.path === '/' ? 'Snigdha OS — Linux, with intention.' : `${options.title} — Snigdha OS`,
    ogDescription: options.description,
    ogType: options.type || 'website',
    ogUrl: canonical,
    ogLocale: 'en_US',
    ogImage: socialImage,
    ogImageWidth: options.imageWidth ?? 1200,
    ogImageHeight: options.imageHeight ?? 630,
    ...(options.imageAlt ? { ogImageAlt: options.imageAlt } : {}),
    twitterTitle: options.path === '/' ? 'Snigdha OS — Linux, with intention.' : `${options.title} — Snigdha OS`,
    twitterDescription: options.description,
    twitterImage: socialImage,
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
          item: `${siteUrl}${crumb.path === '/' ? '/' : crumb.path}`,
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
