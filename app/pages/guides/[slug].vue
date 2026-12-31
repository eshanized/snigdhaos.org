<script setup lang="ts">
import { formatShortDate } from '~/utils/gitlab'

const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, ''))

const { data: guide } = await useAsyncData(`guide-${path.value}`, () =>
  queryCollection('guides').path(path.value).first(),
)

if (!guide.value) {
  throw createError({ statusCode: 404, statusMessage: 'Guide not found' })
}

useSiteSeo({
  title: guide.value.title,
  description: guide.value.description,
  path: path.value,
  type: 'article',
  modifiedTime: guide.value.updatedAt,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Documentation', path: '/docs' },
    { name: guide.value.title, path: path.value },
  ],
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: guide.value.title,
        description: guide.value.description,
        dateModified: guide.value.updatedAt,
        inLanguage: 'en',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://snigdhaos.org${path.value}`,
        },
        image: ['https://snigdhaos.org/og/snigdhaos.jpg'],
        author: { '@id': 'https://snigdhaos.org/#organization' },
        publisher: { '@id': 'https://snigdhaos.org/#organization' },
      }),
    },
  ],
})
</script>

<template>
  <article v-if="guide" class="py-14 sm:py-20">
    <div class="site-container max-w-3xl">
      <UiBreadcrumbs
        :items="[
          { name: 'Home', path: '/' },
          { name: 'Documentation', path: '/docs' },
          { name: guide.title, path },
        ]"
      />

      <header class="pb-8 border-b border-[var(--border-subtle)] space-y-4">
        <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
          <span class="font-medium text-[var(--ink-brand)]">{{ guide.section }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="guide.updatedAt" class="font-mono">Updated {{ formatShortDate(guide.updatedAt) }}</time>
        </div>

        <h1 class="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.028em] leading-[1.12] text-[var(--ink-primary)]">
          {{ guide.title }}
        </h1>
        <p class="text-lg leading-relaxed text-[var(--ink-secondary)]">
          {{ guide.description }}
        </p>
      </header>

      <div class="snigdha-prose py-10">
        <ContentRenderer :value="guide" />
      </div>

      <footer class="pt-8 border-t border-[var(--border-subtle)]">
        <NuxtLink
          to="/docs"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
        >
          <span>Back to documentation</span>
        </NuxtLink>
      </footer>
    </div>
  </article>
</template>
