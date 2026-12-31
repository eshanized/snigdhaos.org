<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { formatShortDate } from '~/utils/gitlab'

const { data: posts } = await useAsyncData('home-latest-journal', () =>
  queryCollection('journal').order('date', 'DESC').limit(3).all(),
)
</script>

<template>
  <section class="py-24 sm:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]">
    <div class="site-container">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <h2 class="font-display text-[clamp(2rem,3.6vw,2.75rem)] text-[var(--ink-primary)] tracking-[-0.03em]">
          Latest from the journal
        </h2>
        <NuxtLink to="/journal" class="btn-outline self-start sm:self-auto">
          <span>View journal</span>
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>
      </div>

      <div v-if="posts && posts.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NuxtLink
          v-for="post in posts"
          :key="post.path"
          :to="post.path"
          class="group rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-7 flex flex-col justify-between gap-8 transition-colors"
        >
          <div class="space-y-3">
            <div class="flex items-center gap-2.5 text-[12.5px] text-[var(--ink-muted)]">
              <span class="font-medium text-[var(--ink-brand)]">{{ post.category }}</span>
              <span aria-hidden="true">·</span>
              <time :datetime="post.date" class="tabular-nums">{{ formatShortDate(post.date) }}</time>
            </div>
            <h3 class="text-[19px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
              {{ post.title }}
            </h3>
            <p class="text-[14px] leading-[1.6] text-[var(--ink-secondary)] line-clamp-3">
              {{ post.description }}
            </p>
          </div>
          <span class="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink-primary)]">
            <span>Read article</span>
            <ArrowRight class="w-4 h-4 text-[var(--ink-muted)] group-hover:translate-x-0.5 transition-transform" />
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
