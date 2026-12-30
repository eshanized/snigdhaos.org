<script setup lang="ts">
import { EDITIONS } from '~/data/catalog'

const edition = EDITIONS.find(e => e.slug === 'decentralize')!

useSiteSeo({
  title: 'Snigdha OS Decentralize',
  description: edition.summary,
  path: '/editions/decentralize',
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
