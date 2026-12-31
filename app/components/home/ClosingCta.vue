<script setup lang="ts">
import { ArrowUpRight, Download } from 'lucide-vue-next'
import { OFFICIAL_CONTACTS } from '~/data/catalog'
</script>

<template>
  <section class="py-24 sm:py-32 ambient-band border-t border-[var(--border-subtle)]">
    <div class="site-container text-center max-w-2xl mx-auto">
      <h2 class="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] text-[var(--ink-primary)] tracking-[-0.032em] text-balance">
        Inspect the source. Verify every claim.
      </h2>
      <p class="mt-4 text-[1.0625rem] leading-[1.65] text-[var(--ink-secondary)]">
        Package recipes, desktop themes, engineering standards, and release gates are published openly on GitLab.
      </p>
      <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
        <NuxtLink to="/downloads" class="btn-primary px-6">
          <span>Downloads</span>
          <Download class="w-4 h-4" />
        </NuxtLink>
        <a
          :href="OFFICIAL_CONTACTS.gitlabOrg"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-outline px-6"
        >
          <span>Open GitLab</span>
          <ArrowUpRight class="w-4 h-4" />
        </a>
      </div>
    </div>
  </section>
</template>
