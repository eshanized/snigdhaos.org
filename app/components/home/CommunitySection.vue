<script setup lang="ts">
import { OFFICIAL_CONTACTS } from '~/data/catalog'
</script>

<template>
  <section class="relative py-24 sm:py-32 overflow-hidden bg-[var(--bg-canvas)]">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        :src="useAssetUrl('/artwork/brandmark-metallic-heritage.webp')"
        alt=""
        loading="lazy"
        class="hidden dark:block w-full h-full object-cover object-right opacity-[0.24]"
      >
      <img
        :src="useAssetUrl('/artwork/brandmark-negative-space.webp')"
        alt=""
        loading="lazy"
        class="block dark:hidden w-full h-full object-cover object-right opacity-[0.3]"
      >
      <div class="absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)] via-[var(--bg-canvas)]/88 to-[var(--bg-canvas)]/60" />
    </div>

    <div class="site-container relative">
      <AnimationReveal class="max-w-2xl space-y-6">
        <p class="text-[13px] font-medium text-[var(--ink-brand)]">Community</p>
        <h2 class="font-display text-[2.6rem] sm:text-5xl lg:text-[3.75rem] leading-[1.03] tracking-[-0.025em] text-[var(--ink-primary)]">
          Built in the open.
        </h2>
        <p class="text-base sm:text-[1.0625rem] leading-[1.68] text-[var(--ink-secondary)] max-w-[52ch]">
          Every package recipe, theme layer, engineering standard, and release gate is developed transparently on GitLab. Read the source, file issues, or help shape the next release.
        </p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
          <a
            :href="OFFICIAL_CONTACTS.gitlabOrg"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            Visit GitLab
          </a>
          <NuxtLink to="/community" class="btn-quiet">
            How to contribute
          </NuxtLink>
        </div>
      </AnimationReveal>
    </div>
  </section>
</template>
