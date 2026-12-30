<script setup lang="ts">
import { ArrowUpRight, Mail, ShieldCheck, Globe } from 'lucide-vue-next'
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
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container max-w-4xl">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Contact"
        title="Official project channels"
        description="Only verified channels documented in Snigdha OS repositories are listed below."
      />

      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <a
          :href="`mailto:${OFFICIAL_CONTACTS.email}`"
          class="rounded-2xl surface-card p-6 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
        >
          <div>
            <span class="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--ink-brand)] flex items-center justify-center mb-4">
              <Mail class="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 class="text-base font-semibold text-[var(--ink-primary)] mb-1">Maintainer email</h2>
            <p class="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Direct inquiries for {{ OFFICIAL_CONTACTS.maintainer }} regarding project coordination or private notices.
            </p>
          </div>
          <p class="mt-5 font-mono text-xs text-[var(--ink-brand)] break-all">{{ OFFICIAL_CONTACTS.email }}</p>
        </a>

        <a
          :href="OFFICIAL_CONTACTS.gitlabOrg"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl surface-card p-6 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
        >
          <div>
            <span class="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--ink-brand)] flex items-center justify-center mb-4">
              <Globe class="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 class="text-base font-semibold text-[var(--ink-primary)] mb-1">GitLab organization</h2>
            <p class="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Public issues, merge requests, architecture discussions, and repository documentation.
            </p>
          </div>
          <p class="mt-5 font-mono text-xs text-[var(--ink-brand)] inline-flex items-center gap-1">
            <span>gitlab.com/SnigdhaOS</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </p>
        </a>

        <a
          href="https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/blob/master/SECURITY.md"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl surface-card p-6 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
        >
          <div>
            <span class="w-10 h-10 rounded-xl bg-[var(--status-warn-bg)] text-[var(--status-warn)] flex items-center justify-center mb-4">
              <ShieldCheck class="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 class="text-base font-semibold text-[var(--ink-primary)] mb-1">Security reports</h2>
            <p class="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Review repository SECURITY.md guidelines before reporting vulnerabilities privately.
            </p>
          </div>
          <p class="mt-5 font-mono text-xs text-[var(--ink-brand)] inline-flex items-center gap-1">
            <span>SECURITY.md</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </p>
        </a>
      </div>
    </div>
  </div>
</template>
