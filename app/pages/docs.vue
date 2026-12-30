<script setup lang="ts">
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-vue-next'
import { DOC_GROUPS } from '~/data/catalog'

useSiteSeo({
  title: 'Documentation',
  description:
    'Find official Snigdha OS documentation across editions, Plasma 6 desktop styling, system architecture, package management, security, applications, and engineering standards.',
  path: '/docs',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Documentation', path: '/docs' },
  ],
})

const { data: guides } = await useAsyncData('guides-list', () =>
  queryCollection('guides').order('order', 'ASC').all(),
)

const { data: faqs } = await useAsyncData('faq-list', () =>
  queryCollection('faq').order('order', 'ASC').all(),
)
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Documentation', path: '/docs' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Documentation"
        title="One index for the entire Snigdha OS ecosystem"
        description="Links point strictly to verified repository documentation and guides hosted on this site or inside the public SnigdhaOS GitLab organization."
      />

      <!-- Categorized link directory -->
      <section class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="group in DOC_GROUPS"
          :key="group.title"
          class="rounded-2xl surface-card p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <h2 class="text-lg font-semibold text-[var(--ink-primary)] mb-1.5">{{ group.title }}</h2>
            <p class="text-sm text-[var(--ink-secondary)] mb-5">{{ group.description }}</p>
            <ul class="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              <li v-for="link in group.links" :key="link.label">
                <a
                  v-if="link.external"
                  :href="link.to"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-sm text-[var(--ink-primary)] hover:text-[var(--ink-brand)] transition-colors"
                >
                  <span>{{ link.label }}</span>
                  <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                </a>
                <NuxtLink
                  v-else
                  :to="link.to"
                  class="inline-flex items-center gap-1.5 text-sm text-[var(--ink-brand)] hover:underline underline-offset-4"
                >
                  <span>{{ link.label }}</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Local Markdown Guides via Nuxt Content -->
      <section id="local-guides" class="mt-16 pt-12 border-t border-[var(--border-subtle)]">
        <div class="flex items-center gap-2.5 mb-2">
          <BookOpen class="w-5 h-5 text-[var(--ink-brand)]" />
          <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">Website guides</h2>
        </div>
        <p class="text-sm text-[var(--ink-secondary)] mb-8">
          Original editorial guides maintained in Markdown via Nuxt Content.
        </p>

        <div v-if="guides && guides.length > 0" class="space-y-8">
          <article
            v-for="guide in guides"
            :key="guide.path"
            class="rounded-2xl surface-card p-7 sm:p-9"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-[var(--ink-muted)]">
              <span class="font-medium text-[var(--ink-brand)]">{{ guide.section }}</span>
              <span class="font-mono">Updated {{ guide.updatedAt }}</span>
            </div>
            <h3 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-2">{{ guide.title }}</h3>
            <p class="text-sm text-[var(--ink-secondary)] mb-6">{{ guide.description }}</p>
            <div class="snigdha-prose pt-4 border-t border-[var(--border-subtle)]">
              <ContentRenderer :value="guide" />
            </div>
          </article>
        </div>
      </section>

      <!-- FAQ -->
      <section v-if="faqs && faqs.length > 0" class="mt-16 pt-12 border-t border-[var(--border-subtle)] max-w-3xl">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">
          Frequently asked questions
        </h2>
        <div class="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <details v-for="faq in faqs" :key="faq.question" class="py-4 group">
            <summary class="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-[var(--ink-primary)]">
              <span>{{ faq.question }}</span>
              <span class="text-[var(--ink-muted)] group-open:rotate-45 transition-transform text-lg leading-none" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] pr-6">
              {{ faq.answer }}
            </p>
          </details>
        </div>
      </section>
    </div>
  </div>
</template>
