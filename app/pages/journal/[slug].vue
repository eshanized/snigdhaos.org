<script setup lang="ts">
import { ArrowLeft, Check, Copy } from 'lucide-vue-next'
import { formatShortDate } from '~/utils/gitlab'

const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, ''))

const { data: post } = await useAsyncData(`journal-${path.value}`, () =>
  queryCollection('journal').path(path.value).first(),
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

useSiteSeo({
  title: post.value.title,
  description: post.value.description,
  path: path.value,
  type: 'article',
  publishedTime: post.value.date,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/journal' },
    { name: post.value.title, path: path.value },
  ],
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.value.title,
        description: post.value.description,
        datePublished: post.value.date,
        inLanguage: 'en',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://snigdhaos.org${path.value}`,
        },
        image: ['https://snigdhaos.org/og/snigdhaos.jpg'],
        author: {
          '@type': 'Person',
          name: post.value.author,
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://snigdhaos.org/#organization',
          name: 'Snigdha OS',
          url: 'https://snigdhaos.org',
          logo: {
            '@type': 'ImageObject',
            url: 'https://snigdhaos.org/og/snigdhaos.jpg',
          },
        },
      }),
    },
  ],
})

const copied = ref(false)
async function copyLink() {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(`https://snigdhaos.org${path.value}`)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    // Clipboard unavailable
  }
}
</script>

<template>
  <article v-if="post" class="py-14 sm:py-20">
    <div class="site-container max-w-3xl">
      <UiBreadcrumbs
        :items="[
          { name: 'Home', path: '/' },
          { name: 'Journal', path: '/journal' },
          { name: post.title, path: path },
        ]"
      />

      <header class="pb-8 border-b border-[var(--border-subtle)] space-y-4">
        <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
          <span class="font-medium text-[var(--ink-brand)]">{{ post.category }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="post.date" class="font-mono">{{ formatShortDate(post.date) }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ post.readingTime }} min read</span>
        </div>

        <h1 class="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.028em] leading-[1.12] text-[var(--ink-primary)]">
          {{ post.title }}
        </h1>
        <p class="text-lg leading-relaxed text-[var(--ink-secondary)]">
          {{ post.description }}
        </p>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-[var(--ink-muted)]">
          <span>By <strong class="text-[var(--ink-primary)] font-medium">{{ post.author }}</strong></span>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            @click="copyLink"
          >
            <Check v-if="copied" class="w-3.5 h-3.5 text-[var(--status-ok)]" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copied ? 'Link copied' : 'Copy link' }}</span>
          </button>
        </div>
      </header>

      <div class="snigdha-prose py-10">
        <ContentRenderer :value="post" />
      </div>

      <footer class="pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <NuxtLink
          to="/journal"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Back to journal</span>
        </NuxtLink>
        <div v-if="post.tags.length > 0" class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-muted)]"
          >
            #{{ tag }}
          </span>
        </div>
      </footer>
    </div>
  </article>
</template>
