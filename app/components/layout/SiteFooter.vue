<script setup lang="ts">
import { OFFICIAL_CONTACTS } from '~/data/catalog'

const columns = [
  {
    heading: 'Product',
    links: [
      { label: 'Editions', to: '/editions' },
      { label: 'Eclipse Desktop', to: '/editions/eclipse' },
      { label: 'Decentralize Live', to: '/editions/decentralize' },
      { label: 'Desktop gallery', to: '/desktop' },
      { label: 'Downloads', to: '/downloads' },
    ],
  },
  {
    heading: 'Engineering',
    links: [
      { label: 'Applications', to: '/apps' },
      { label: 'Projects', to: '/projects' },
      { label: 'Documentation', to: '/docs' },
      { label: 'Discover', to: '/discover' },
    ],
  },
  {
    heading: 'Organization',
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
    <div class="site-container py-16 sm:py-20">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div class="md:col-span-5 space-y-4">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5">
            <UiBrandMark :size="22" />
            <span class="text-[16px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
              Snigdha OS
            </span>
          </NuxtLink>
          <p class="text-[14px] leading-relaxed text-[var(--ink-secondary)] max-w-xs">
            Snigdha OS is an independent Arch Linux distribution focused on calm design, privacy, and transparent releases.
          </p>
        </div>

        <div class="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div v-for="col in columns" :key="col.heading">
            <h3 class="text-[12.5px] font-medium text-[var(--ink-muted)] mb-4">
              {{ col.heading }}
            </h3>
            <ul class="space-y-2.5">
              <li v-for="link in col.links" :key="link.to">
                <NuxtLink
                  :to="link.to"
                  class="text-[14px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Subtle large wordmark signature inspired by antigravity.google -->
      <div class="mt-16 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[var(--ink-muted)]">
        <p>© {{ new Date().getFullYear() }} Snigdha OS · Static build, zero tracking</p>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            :href="OFFICIAL_CONTACTS.gitlabOrg"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[var(--ink-primary)] transition-colors"
          >
            GitLab
          </a>
          <a
            :href="`mailto:${OFFICIAL_CONTACTS.email}`"
            class="hover:text-[var(--ink-primary)] transition-colors"
          >
            {{ OFFICIAL_CONTACTS.email }}
          </a>
          <span>GitLab Pages</span>
        </div>
      </div>
    </div>
  </footer>
</template>
