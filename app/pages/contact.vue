<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { OFFICIAL_CONTACTS } from '~/data/catalog'

useSiteSeo({
  title: 'Contact',
  description:
    'Verified official contact channels for the Snigdha OS project: email, GitLab organization, and security disclosure guidance.',
  path: '/contact',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ],
})

const channels = [
  {
    title: 'Maintainer email',
    description: `Direct inquiries for ${OFFICIAL_CONTACTS.maintainer} regarding project coordination or private notices.`,
    href: `mailto:${OFFICIAL_CONTACTS.email}`,
    label: OFFICIAL_CONTACTS.email,
    external: false,
  },
  {
    title: 'GitLab organization',
    description: 'Public issues, merge requests, architecture discussions, and repository documentation.',
    href: OFFICIAL_CONTACTS.gitlabOrg,
    label: 'gitlab.com/SnigdhaOS',
    external: true,
  },
  {
    title: 'Security reports',
    description: 'Review repository SECURITY.md guidelines before reporting vulnerabilities privately.',
    href: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/blob/master/SECURITY.md',
    label: 'SECURITY.md',
    external: true,
  },
]
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container max-w-4xl">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Contact"
        title="Official project channels."
        description="Only verified channels documented in Snigdha OS repositories are listed below."
      />

      <div class="mt-14 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
        <a
          v-for="ch in channels"
          :key="ch.title"
          :href="ch.href"
          :target="ch.external ? '_blank' : undefined"
          :rel="ch.external ? 'noopener noreferrer' : undefined"
          class="group py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[var(--bg-subtle)] px-2 -mx-2 transition-colors"
        >
          <h2 class="md:col-span-3 text-base font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
            {{ ch.title }}
          </h2>
          <p class="md:col-span-6 text-sm text-[var(--ink-secondary)] leading-relaxed">{{ ch.description }}</p>
          <span class="md:col-span-3 md:text-right font-mono text-xs text-[var(--ink-brand)] inline-flex md:justify-end items-center gap-1 break-all">
            <span>{{ ch.label }}</span>
            <ArrowUpRight v-if="ch.external" class="w-3.5 h-3.5 shrink-0" />
          </span>
        </a>
      </div>
    </div>
  </div>
</template>
