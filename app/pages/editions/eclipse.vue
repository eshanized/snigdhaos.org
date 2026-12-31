<script setup lang="ts">
import { EDITIONS } from '~/data/catalog'

const edition = EDITIONS.find(e => e.slug === 'eclipse')!

useSiteSeo({
  title: 'Snigdha OS Eclipse',
  description: edition.summary,
  path: '/editions/eclipse',
  image: '/og/eclipse.jpg',
  imageAlt: 'Snigdha OS Eclipse desktop — KDE Plasma 6 Wayland',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Editions', path: '/editions' },
    { name: 'Eclipse', path: '/editions/eclipse' },
  ],
})
</script>

<template>
  <EditionsEditionDetailView :edition="edition" />
</template>
