<script setup lang="ts">
import { ArrowLeft, Compass } from 'lucide-vue-next'
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: is404.value ? 'Page not found' : 'Something went wrong',
  description: is404.value
    ? 'This route does not exist on snigdhaos.org. Check the URL or navigate back to the main site.'
    : 'An unexpected error occurred while rendering this page on snigdhaos.org.',
  robots: 'noindex, follow',
})

function handleClear() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
    <LayoutSiteHeader />
    <main class="flex-1 flex items-center justify-center py-24">
      <div class="site-container max-w-xl text-center">
        <p class="font-mono text-sm text-[var(--ink-brand)] mb-4">
          HTTP {{ error?.statusCode || 500 }}
        </p>
        <h1 class="font-display text-5xl sm:text-6xl tracking-[-0.025em] mb-4">
          {{ is404 ? 'Page not found.' : 'Something went wrong.' }}
        </h1>
        <p class="text-[var(--ink-secondary)] leading-relaxed mb-8">
          {{
            is404
              ? 'This route does not exist on snigdhaos.org. Check the URL or navigate back to the main site.'
              : error?.statusMessage || 'An unexpected error occurred while rendering this page.'
          }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors cursor-pointer"
            @click="handleClear"
          >
            <ArrowLeft class="w-4 h-4" />
            Return home
          </button>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium transition-colors"
          >
            <Compass class="w-4 h-4" />
            Explore projects
          </NuxtLink>
        </div>
      </div>
    </main>
    <LayoutSiteFooter />
  </div>
</template>
