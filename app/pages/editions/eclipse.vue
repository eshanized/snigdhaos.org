<script setup lang="ts">
import { EDITIONS } from '~/data/catalog'

const edition = EDITIONS.find(e => e.slug === 'eclipse')!

useSiteSeo({
  title: 'Snigdha OS Eclipse',
  description: edition.summary,
  path: '/editions/eclipse',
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
