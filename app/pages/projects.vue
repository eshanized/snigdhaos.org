<script setup lang="ts">
import { ChevronDown, Search, X } from 'lucide-vue-next'
import { filterAndSortProjects, formatShortDate } from '~/utils/gitlab'

useSiteSeo({
  title: 'Projects Explorer',
  description:
    'Browse the complete public catalogue of Snigdha OS repositories synced from GitLab, filtered by category, technology, and recent activity.',
  path: '/projects',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ],
})

const { projects, group, categories, categoryCounts, technologies, syncedAt } = useGitLabData()

const query = ref('')
const selectedCategory = ref('All')
const selectedTech = ref('All')
const sortBy = ref<'activity' | 'name' | 'stars'>('activity')

const filteredProjects = computed(() =>
  filterAndSortProjects(projects.value, {
    query: query.value,
    category: selectedCategory.value,
    technology: selectedTech.value,
    sort: sortBy.value,
  }),
)

function resetFilters() {
  query.value = ''
  selectedCategory.value = 'All'
  selectedTech.value = 'All'
  sortBy.value = 'activity'
}
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }]" />

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--border-subtle)]">
        <UiSectionHeader
          as="h1"
          kicker="Projects explorer"
          title="Every active Snigdha OS repository"
          :description="`Public catalogue synced from gitlab.com/${group.fullPath} (group ID ${group.id}) across ${group.subgroupCount} subgroups on ${formatShortDate(syncedAt)}. Repositories include tools, configs, libraries, and in-progress projects — not all are finished user apps.`"
        />
        <a
          :href="group.webUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center h-10 px-4 rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0 transition-colors"
        >
          Open GitLab group
        </a>
      </div>

      <!-- Controls -->
      <div class="mt-8 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div class="relative md:col-span-6">
            <Search class="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              v-model="query"
              type="search"
              placeholder="Search by repository name, namespace, topic, or description..."
              aria-label="Search GitLab projects"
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

          <div class="relative md:col-span-3">
            <select
              v-model="selectedTech"
              aria-label="Filter by technology"
              class="w-full h-11 pl-3.5 pr-9 appearance-none rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              <option v-for="tech in technologies" :key="tech" :value="tech">
                {{ tech === 'All' ? 'All technologies' : tech }}
              </option>
            </select>
            <ChevronDown class="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          </div>

          <div class="relative md:col-span-3">
            <select
              v-model="sortBy"
              aria-label="Sort projects"
              class="w-full h-11 pl-3.5 pr-9 appearance-none rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              <option value="activity">Sort: Recent activity</option>
              <option value="name">Sort: Namespace (A–Z)</option>
              <option value="stars">Sort: Star count</option>
            </select>
            <ChevronDown class="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors cursor-pointer"
            :class="
              selectedCategory === cat
                ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
            <span class="ml-1 opacity-70 tabular-nums">{{ categoryCounts[cat] || 0 }}</span>
          </button>
        </div>
      </div>

      <div class="mt-6 flex items-center justify-between gap-4">
        <p class="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
          Showing {{ filteredProjects.length }} of {{ projects.length }} active repositories
        </p>
        <button
          v-if="query || selectedCategory !== 'All' || selectedTech !== 'All' || sortBy !== 'activity'"
          type="button"
          class="text-xs font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 cursor-pointer"
          @click="resetFilters"
        >
          Reset all filters
        </button>
      </div>

      <div v-if="filteredProjects.length > 0" class="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <ProjectsProjectCard v-for="project in filteredProjects" :key="project.id" :project="project" />
      </div>

      <div v-else class="mt-10 rounded-[6px] surface-card p-12 text-center">
        <p class="text-base font-semibold text-[var(--ink-primary)]">No repositories match these filters</p>
        <p class="text-sm text-[var(--ink-secondary)] mt-2">
          Try broadening your search query or selecting a different category or technology.
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center h-9 px-4 rounded-[4px] bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] text-sm font-medium cursor-pointer hover:bg-[var(--accent-btn-hover)] transition-colors"
          @click="resetFilters"
        >
          Clear filters
        </button>
      </div>
    </div>
  </div>
</template>
