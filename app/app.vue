<script setup lang="ts">
import { MotionConfig } from 'motion-v'

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://snigdhaos.org').replace(/\/+$/, '')

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Snigdha OS',
        url: siteUrl,
        logo: `${siteUrl}/brand/snigdhaos.svg`,
        description:
          'Canonical engineering organization for Snigdha OS, an independent, security-oriented, and performance-tuned Linux distribution based on Arch Linux.',
        sameAs: ['https://gitlab.com/SnigdhaOS'],
        email: 'eshan@snigdhaos.org',
      }),
    },
  ],
})
</script>

<template>
  <MotionConfig reduced-motion="user">
    <UApp>
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <div class="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <LayoutSiteHeader />
        <main id="main-content" class="flex-1">
          <NuxtPage />
        </main>
        <LayoutSiteFooter />
      </div>
    </UApp>
  </MotionConfig>
</template>
