<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { OFFICIAL_CONTACTS } from '~/data/catalog'

useSiteSeo({
  title: 'Community & Contributing',
  description:
    'Contribute to Snigdha OS through GitLab issues, merge requests, documentation, and Engineering Standards. Official channels only.',
  path: '/community',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Community', path: '/community' },
  ],
})

const pathways = [
  {
    title: 'Report issues',
    description: 'File reproducible bug reports directly on the affected repository’s GitLab issue tracker. Include logs or sanitized System Reporter output where helpful.',
    href: OFFICIAL_CONTACTS.gitlabGroup,
    cta: 'Browse repositories',
  },
  {
    title: 'Submit merge requests',
    description: 'Fork the target repository, follow its CONTRIBUTING.md and local lint/test targets (such as make check, make lint, make test), and open a focused MR.',
    href: 'https://gitlab.com/SnigdhaOS/docs/developer/standards',
    cta: 'Engineering standards',
  },
  {
    title: 'Improve documentation',
    description: 'Documentation improvements for editions, Plasma 6 themes, package profiles, and native tools are reviewed through the same merge request flow.',
    href: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/docs',
    cta: 'Decentralize docs repo',
  },
  {
    title: 'Report security issues',
    description: 'Do not disclose unpatched vulnerabilities in public issues. Check the repository SECURITY.md file or contact the maintainer directly.',
    href: `mailto:${OFFICIAL_CONTACTS.email}`,
    cta: OFFICIAL_CONTACTS.email,
  },
]
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Community', path: '/community' }]" />

      <div class="max-w-3xl">
        <UiSectionHeader
          as="h1"
          kicker="Community"
          title="Collaborate where the code lives."
          description="Snigdha OS coordinates engineering, issue tracking, reviews, and security disclosures through its official GitLab organization."
        />
      </div>

      <div class="mt-14 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
        <article
          v-for="item in pathways"
          :key="item.title"
          class="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
        >
          <h2 class="md:col-span-3 text-lg font-medium text-[var(--ink-primary)]">{{ item.title }}</h2>
          <p class="md:col-span-6 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">{{ item.description }}</p>
          <div class="md:col-span-3 md:text-right">
            <a
              :href="item.href"
              :target="item.href.startsWith('http') ? '_blank' : undefined"
              :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>{{ item.cta }}</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>

      <section class="mt-16 max-w-3xl space-y-4">
        <h2 class="font-display text-3xl text-[var(--ink-primary)]">Code of conduct &amp; policies</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Individual repositories include authoritative <code class="font-mono text-xs text-[var(--ink-primary)]">CODE_OF_CONDUCT.md</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">CONTRIBUTING.md</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">SECURITY.md</code>, and <code class="font-mono text-xs text-[var(--ink-primary)]">LICENSE</code> files. Always review the repository-level policy before contributing.
        </p>
        <div class="flex flex-wrap gap-6 pt-2 text-sm">
          <a
            href="https://gitlab.com/SnigdhaOS/distributions/decentralize/iso/-/blob/master/CODE_OF_CONDUCT.md"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            <span>CODE_OF_CONDUCT.md</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          <a
            href="https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/blob/master/CONTRIBUTING.md"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            <span>CONTRIBUTING.md</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          <a
            href="https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/blob/master/SECURITY.md"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            <span>SECURITY.md</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  </div>
</template>
