<script setup lang="ts">
import { OFFICIAL_CONTACTS } from '~/data/catalog'

const columns = [
  {
    heading: 'Operating system',
    links: [
      { label: 'Editions', to: '/editions' },
      { label: 'Snigdha OS Eclipse', to: '/editions/eclipse' },
      { label: 'Snigdha OS Decentralize', to: '/editions/decentralize' },
      { label: 'Desktop experience', to: '/desktop' },
    ],
  },
  {
    heading: 'Ecosystem',
    links: [
      { label: 'Applications', to: '/apps' },
      { label: 'Project explorer', to: '/projects' },
      { label: 'Downloads', to: '/downloads' },
      { label: 'Documentation', to: '/docs' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'Journal', to: '/journal' },
      { label: 'Community', to: '/community' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
</script>

<template>
  <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <div class="site-container py-16">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div class="md:col-span-5 space-y-4">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5">
            <UiBrandMark :size="22" />
            <span class="font-medium tracking-[-0.02em] text-[15px] text-[var(--ink-primary)]">
              Snigdha OS
            </span>
          </NuxtLink>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-xs">
            An independently engineered Arch Linux operating system uniting a considered KDE Plasma 6 desktop with focused native tools.
          </p>
          <a
            :href="OFFICIAL_CONTACTS.gitlabOrg"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block text-sm text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            gitlab.com/SnigdhaOS
          </a>
        </div>

        <div class="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div v-for="col in columns" :key="col.heading">
            <h3 class="text-xs font-medium text-[var(--ink-muted)] mb-4">
              {{ col.heading }}
            </h3>
            <ul class="space-y-2.5">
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

      <div class="mt-16 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
        <p>© {{ new Date().getFullYear() }} Snigdha OS</p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>No third-party tracking</span>
          <a :href="`mailto:${OFFICIAL_CONTACTS.email}`" class="hover:text-[var(--ink-primary)] transition-colors">
            {{ OFFICIAL_CONTACTS.email }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
