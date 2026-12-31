<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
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

if (faqs.value && faqs.value.length > 0) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.value.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }),
      },
    ],
  })
}
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Documentation', path: '/docs' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Documentation"
        title="One index for the ecosystem."
        description="Every entry links directly to verified repository documentation or guides maintained in this site."
      />

      <!-- Categorized link directory — open hairline columns -->
      <section class="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 border-t border-[var(--border-subtle)] pt-12">
        <div
          v-for="group in DOC_GROUPS"
          :key="group.title"
          class="space-y-4"
        >
          <div>
            <h2 class="text-lg font-medium text-[var(--ink-primary)]">{{ group.title }}</h2>
            <p class="text-sm text-[var(--ink-secondary)] mt-1">{{ group.description }}</p>
          </div>
          <ul class="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            <li v-for="link in group.links" :key="link.label" class="py-2.5">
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
                class="text-sm text-[var(--ink-brand)] hover:underline underline-offset-4"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </section>

      <!-- Local Markdown Guides via Nuxt Content -->
      <section id="local-guides" class="mt-20 pt-14 border-t border-[var(--border-subtle)] max-w-3xl">
        <h2 class="font-display text-3xl sm:text-4xl text-[var(--ink-primary)] mb-2">Website guides</h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-10">
          Editorial guides maintained in Markdown via Nuxt Content.
        </p>

        <div v-if="guides && guides.length > 0" class="space-y-12">
          <article
            v-for="guide in guides"
            :key="guide.path"
            class="border-t border-[var(--border-subtle)] pt-8"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-[var(--ink-muted)]">
              <span class="font-medium text-[var(--ink-brand)]">{{ guide.section }}</span>
              <span class="font-mono">Updated {{ guide.updatedAt }}</span>
            </div>
            <h3 class="font-display text-3xl text-[var(--ink-primary)] mb-2">
              <NuxtLink :to="guide.path" class="hover:text-[var(--ink-brand)] transition-colors">
                {{ guide.title }}
              </NuxtLink>
            </h3>
            <p class="text-sm text-[var(--ink-secondary)] mb-6">{{ guide.description }}</p>
            <NuxtLink
              :to="guide.path"
              class="inline-flex items-center gap-1.5 text-sm text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>Read the guide</span>
              <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
            </NuxtLink>
          </article>
        </div>
      </section>

      <!-- FAQ -->
      <section v-if="faqs && faqs.length > 0" class="mt-20 pt-14 border-t border-[var(--border-subtle)] max-w-3xl">
        <h2 class="font-display text-3xl sm:text-4xl text-[var(--ink-primary)] mb-6">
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
