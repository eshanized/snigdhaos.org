<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { OFFICIAL_CONTACTS } from '~/data/catalog'

const { group, projects, syncedAt } = useGitLabData()

const columns = [
  {
    heading: 'Operating system',
    links: [
      { label: 'Discover', to: '/discover' },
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
      { label: 'Releases & downloads', to: '/downloads' },
      { label: 'Documentation', to: '/docs' },
      { label: 'Journal', to: '/journal' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'Community & contributing', to: '/community' },
      { label: 'About Snigdha OS', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
</script>

<template>
  <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] mt-24">
    <div class="site-container py-16">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div class="md:col-span-4 space-y-4">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5">
            <UiBrandMark :size="28" :show-plate="false" />
            <span class="font-semibold tracking-[-0.02em] text-base text-[var(--ink-primary)]">
              Snigdha OS
            </span>
          </NuxtLink>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-xs">
            Independently engineered Arch Linux operating system pairing a refined KDE Plasma 6 desktop with focused native tools and open engineering standards.
          </p>
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a
              :href="OFFICIAL_CONTACTS.gitlabOrg"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>gitlab.com/SnigdhaOS</span>
              <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <p class="text-xs font-mono text-[var(--ink-muted)] pt-2">
            {{ projects.length }} active repos · {{ group.subgroupCount }} subgroups · synced {{ syncedAt.slice(0, 10) }}
          </p>
        </div>

        <div class="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div v-for="col in columns" :key="col.heading">
            <h3 class="text-sm font-semibold text-[var(--ink-primary)] mb-4">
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

      <div class="mt-14 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
        <p>
          © {{ new Date().getFullYear() }} Snigdha OS. Open-source repositories licensed individually on GitLab.
        </p>
        <p class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>No third-party trackers or analytics.</span>
          <a :href="`mailto:${OFFICIAL_CONTACTS.email}`" class="hover:text-[var(--ink-primary)] transition-colors">
            {{ OFFICIAL_CONTACTS.email }}
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
