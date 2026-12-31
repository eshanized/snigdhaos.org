<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-vue-next'
import { APPS_CATALOG } from '~/data/catalog'

useSiteSeo({
  title: 'Applications',
  description:
    'Explore first-party Snigdha OS applications including Atlas, DevStudio, Setup Assistant, Welcome, Updater, Backup, Rescue, Hardware Tool, Firewall, and more.',
  path: '/apps',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Applications', path: '/apps' },
  ],
})

const query = ref('')
const selectedCategory = ref('All')
const categories = ['All', ...Array.from(new Set(APPS_CATALOG.map(a => a.category)))]

const filteredApps = computed(() => {
  const q = query.value.trim().toLowerCase()
  return APPS_CATALOG.filter((app) => {
    if (selectedCategory.value !== 'All' && app.category !== selectedCategory.value) return false
    if (!q) return true
    return `${app.name} ${app.summary} ${app.category} ${app.stack.join(' ')} ${app.repoPath}`.toLowerCase().includes(q)
  })
})

function resetFilters() {
  query.value = ''
  selectedCategory.value = 'All'
}
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Applications', path: '/apps' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Applications"
        title="First-party system and developer tools"
        description="Native applications maintained under SnigdhaOS/apps/system-tools. Most are actively under development; click any application to inspect verified capabilities and repository status."
      />

      <!-- Search and category filter bar -->
      <div class="mt-10 space-y-4">
        <div class="relative max-w-md">
          <Search class="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            v-model="query"
            type="search"
            placeholder="Search applications or technologies..."
            aria-label="Search applications"
            class="w-full h-11 pl-10 pr-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)]"
          >
          <button
            v-if="query"
            type="button"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
            aria-label="Clear search"
            @click="query = ''"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter applications by category">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
            :class="
              selectedCategory === cat
                ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <p class="mt-6 text-xs font-mono text-[var(--ink-muted)]">
        Showing {{ filteredApps.length }} of {{ APPS_CATALOG.length }} applications
      </p>

      <!-- Grid -->
      <div v-if="filteredApps.length > 0" class="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="app in filteredApps"
          :key="app.slug"
          class="rounded-[20px] surface-card overflow-hidden flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
        >
          <div>
            <NuxtLink
              v-if="app.screenshot"
              :to="`/apps/${app.slug}`"
              class="block aspect-[16/10] w-full bg-[#0a0f18] overflow-hidden border-b border-[var(--border-subtle)]"
            >
              <img
                :src="useAssetUrl(app.screenshot.src)"
                :alt="app.screenshot.alt"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
              >
            </NuxtLink>
            <div class="p-6">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-medium text-[var(--ink-muted)]">{{ app.category }}</span>
                <UiStatusBadge :status="app.status" compact />
              </div>
              <div class="flex items-center gap-3">
                <img
                  v-if="app.icon"
                  :src="useAssetUrl(app.icon)"
                  :alt="`${app.name} icon`"
                  width="36"
                  height="36"
                  loading="lazy"
                  class="w-9 h-9 rounded-lg shrink-0"
                >
                <h2 class="text-xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                  <NuxtLink :to="`/apps/${app.slug}`" class="hover:text-[var(--ink-brand)] transition-colors">
                    {{ app.name }}
                  </NuxtLink>
                </h2>
              </div>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">{{ app.summary }}</p>
              <div class="mt-4 flex flex-wrap gap-1.5">
                <span
                  v-for="tech in app.stack"
                  :key="tech"
                  class="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>

          <div class="mx-6 mb-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <NuxtLink
              :to="`/apps/${app.slug}`"
              class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>Details</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </NuxtLink>
            <a
              :href="app.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <span>GitLab</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div v-else class="mt-10 rounded-[20px] surface-card p-12 text-center">
        <p class="text-base font-semibold text-[var(--ink-primary)]">No matching applications</p>
        <p class="text-sm text-[var(--ink-secondary)] mt-2">
          Try clearing your search term or switching back to all categories.
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center h-10 px-5 rounded-full bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] text-sm font-medium cursor-pointer hover:bg-[var(--accent-btn-hover)] transition-colors"
          @click="resetFilters"
        >
          Reset filters
        </button>
      </div>
    </div>
  </div>
</template>
