<script setup lang="ts">
import { EDITIONS } from '~/data/catalog'

const edition = EDITIONS.find(e => e.slug === 'decentralize')!

useSiteSeo({
  title: 'Snigdha OS Decentralize',
  description: edition.summary,
  path: '/editions/decentralize',
  image: '/og/decentralize.jpg',
  imageAlt: 'Snigdha OS Decentralize live OS — Security Center dashboard',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Editions', path: '/editions' },
    { name: 'Decentralize', path: '/editions/decentralize' },
  ],
})
</script>

<template>
  <EditionsEditionDetailView :edition="edition" />
</template>
