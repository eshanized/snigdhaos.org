<script setup lang="ts">
import { OFFICIAL_CONTACTS } from '~/data/catalog'

const columns = [
  {
    heading: 'Targets',
    links: [
      { label: 'Editions overview', to: '/editions' },
      { label: 'Snigdha OS Eclipse', to: '/editions/eclipse' },
      { label: 'Snigdha OS Decentralize', to: '/editions/decentralize' },
      { label: 'Desktop experience', to: '/desktop' },
    ],
  },
  {
    heading: 'Tooling',
    links: [
      { label: 'Applications', to: '/apps' },
      { label: 'Projects explorer', to: '/projects' },
      { label: 'Downloads & proof', to: '/downloads' },
      { label: 'Documentation', to: '/docs' },
    ],
  },
  {
    heading: 'Organization',
    links: [
      { label: 'Discover', to: '/discover' },
      { label: 'Journal', to: '/journal' },
      { label: 'Community', to: '/community' },
      { label: 'About & contact', to: '/about' },
    ],
  },
]
</script>

<template>
  <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]">
    <div class="site-container py-14 sm:py-16">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div class="md:col-span-5 space-y-3.5">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5">
            <UiBrandMark :size="20" />
            <span class="font-display text-[17px] tracking-[0.02em] text-[var(--ink-primary)]">
              Snigdha OS
            </span>
          </NuxtLink>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-sm">
            Arch Linux engineered to prove its own state — uniting a KDecoration3 Plasma 6 desktop, an amnesic security edition, a WSL developer rootfs, and Rust system tools.
          </p>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-xs">
            <a
              :href="OFFICIAL_CONTACTS.gitlabOrg"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              gitlab.com/SnigdhaOS
            </a>
            <a
              :href="`mailto:${OFFICIAL_CONTACTS.email}`"
              class="text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              {{ OFFICIAL_CONTACTS.email }}
            </a>
          </div>
        </div>

        <div class="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div v-for="col in columns" :key="col.heading">
            <h3 class="text-xs font-medium text-[var(--ink-muted)] mb-3.5">
              {{ col.heading }}
            </h3>
            <ul class="space-y-2">
              <li v-for="link in col.links" :key="link.to">
                <NuxtLink
                  :to="link.to"
                  class="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <p>© {{ new Date().getFullYear() }} Snigdha OS · Static build, zero client-side tracking</p>
        <p class="font-mono">Self-hosted fonts · GitLab Pages · Build-time snapshot</p>
      </div>
    </div>
  </footer>
</template>
