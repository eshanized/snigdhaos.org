<script setup lang="ts">
useSiteSeo({
  title: 'Snigdha OS — Arch Linux, refined',
  description:
    'Snigdha OS unites Eclipse (KDE Plasma 6.8.4 Wayland desktop), Decentralize (amnesic Tor-enforced live OS), Snigdha OS WSL, 13 native system tools, and transparent release gates.',
  path: '/',
})

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://snigdhaos.org').replace(/\/+$/, '')

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            name: 'Snigdha OS',
            url: `${siteUrl}/`,
            inLanguage: 'en',
            publisher: { '@id': `${siteUrl}/#organization` },
          },
          {
            '@type': 'OperatingSystem',
            '@id': `${siteUrl}/#os`,
            name: 'Snigdha OS',
            description:
              'Independent Arch Linux distribution featuring Eclipse (KDE Plasma 6 Wayland), Decentralize (amnesic live OS), a WSL developer rootfs, and native Rust/Qt system tools.',
            url: `${siteUrl}/`,
            image: `${siteUrl}/og/snigdhaos.jpg`,
            applicationCategory: 'OperatingSystem',
            operatingSystem: 'Linux (Arch Linux)',
            offers: {
              '@type': 'Offer',
              price: 0,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
            author: { '@id': `${siteUrl}/#organization` },
            publisher: { '@id': `${siteUrl}/#organization` },
            inLanguage: 'en',
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeTargetsSection />
    <HomeToolsSection />
    <HomePolarityBand />
    <HomeReleaseGates />
    <HomeLatestJournal />
    <HomeClosingCta />
  </div>
</template>
