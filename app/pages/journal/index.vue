<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { formatShortDate } from '~/utils/gitlab'

useSiteSeo({
  title: 'Journal',
  description:
    'Announcements, engineering notes, desktop updates, and release readiness articles from the Snigdha OS project.',
  path: '/journal',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/journal' },
  ],
})

const { data: posts } = await useAsyncData('journal-posts', () =>
  queryCollection('journal').order('date', 'DESC').all(),
)

const selectedCategory = ref('All')
const categories = computed(() => {
  const set = new Set((posts.value || []).map(p => p.category))
  return ['All', ...Array.from(set)]
})

const filteredPosts = computed(() => {
  const list = posts.value || []
  if (selectedCategory.value === 'All') return list
  return list.filter(p => p.category === selectedCategory.value)
})
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container max-w-4xl">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Journal', path: '/journal' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Journal"
        title="Notes from the engineering organization"
        description="Markdown-authored articles covering architecture decisions, desktop design, release gates, and ecosystem milestones."
      />

      <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
          :class="
            selectedCategory === cat
              ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent)]'
              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div v-if="filteredPosts.length > 0" class="mt-10 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
        <article v-for="post in filteredPosts" :key="post.path" class="py-8 group">
          <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)] mb-2.5">
            <span class="font-medium text-[var(--ink-brand)]">{{ post.category }}</span>
            <span aria-hidden="true">·</span>
            <time :datetime="post.date" class="font-mono">{{ formatShortDate(post.date) }}</time>
            <span aria-hidden="true">·</span>
            <span>{{ post.readingTime }} min read</span>
          </div>
          <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
            <NuxtLink :to="post.path">
              {{ post.title }}
            </NuxtLink>
          </h2>
          <p class="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-[66ch]">
            {{ post.description }}
          </p>
          <NuxtLink
            :to="post.path"
            class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
          >
            <span>Read article</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </article>
      </div>

      <div v-else class="mt-10 rounded-2xl surface-card p-10 text-center text-sm text-[var(--ink-secondary)]">
        No articles published in this category yet.
      </div>
    </div>
  </div>
</template>
