<script setup lang="ts">
import { ArrowUpRight, GitPullRequest, Bug, FileText, ShieldAlert } from 'lucide-vue-next'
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
    icon: Bug,
    title: 'Report issues',
    description: 'File reproducible bug reports directly on the affected repository’s GitLab issue tracker. Include logs or sanitized System Reporter output where helpful.',
    href: OFFICIAL_CONTACTS.gitlabGroup,
    cta: 'Browse repositories',
  },
  {
    icon: GitPullRequest,
    title: 'Submit merge requests',
    description: 'Fork the target repository, follow its CONTRIBUTING.md and local lint/test targets (such as make check, make lint, make test), and open a focused MR.',
    href: 'https://gitlab.com/SnigdhaOS/docs/developer/standards',
    cta: 'Read engineering standards',
  },
  {
    icon: FileText,
    title: 'Improve documentation',
    description: 'Documentation improvements for editions, Plasma 6 themes, package profiles, and native tools are reviewed through the same merge request flow.',
    href: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/docs',
    cta: 'Decentralize docs repo',
  },
  {
    icon: ShieldAlert,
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
          title="Collaborate directly where the code lives"
          description="Snigdha OS coordinates engineering, issue tracking, reviews, and security disclosures through its official GitLab organization. We do not advertise unofficial chat servers here."
        />
      </div>

      <div class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="item in pathways"
          :key="item.title"
          class="rounded-2xl surface-card p-7 flex flex-col justify-between hover:border-[var(--border-brand)] transition-colors"
        >
          <div>
            <span class="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--ink-brand)] flex items-center justify-center mb-5">
              <component :is="item.icon" class="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 class="text-xl font-semibold text-[var(--ink-primary)] mb-2">{{ item.title }}</h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.description }}</p>
          </div>
          <a
            :href="item.href"
            :target="item.href.startsWith('http') ? '_blank' : undefined"
            :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="mt-6 pt-4 border-t border-[var(--border-subtle)] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            <span>{{ item.cta }}</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
        </article>
      </div>

      <section class="mt-16 rounded-2xl surface-card p-7 sm:p-9 max-w-3xl space-y-4">
        <h2 class="text-xl font-semibold text-[var(--ink-primary)]">Code of conduct & policies</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Individual repositories include authoritative <code class="font-mono text-xs text-[var(--ink-primary)]">CODE_OF_CONDUCT.md</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">CONTRIBUTING.md</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">SECURITY.md</code>, and <code class="font-mono text-xs text-[var(--ink-primary)]">LICENSE</code> files. Always review the repository-level policy before contributing.
        </p>
        <div class="flex flex-wrap gap-4 pt-2 text-sm">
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
