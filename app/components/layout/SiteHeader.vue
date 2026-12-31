<script setup lang="ts">
import { ArrowUpRight, Download, Menu } from 'lucide-vue-next'
import { NAV_LINKS, OFFICIAL_CONTACTS } from '~/data/catalog'

const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function handleScroll() {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <header
    class="sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 border-b"
    :class="
      scrolled
        ? 'bg-[var(--bg-header)] border-[var(--border-subtle)] backdrop-blur-xl'
        : 'bg-transparent border-transparent'
    "
  >
    <div class="site-container flex items-center justify-between h-16 gap-6">
      <div class="flex items-center gap-8 min-w-0">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2.5 shrink-0"
          aria-label="Snigdha OS Home"
        >
          <UiBrandMark :size="22" />
          <span class="text-[15.5px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
            Snigdha OS
          </span>
        </NuxtLink>

        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-1">
          <NuxtLink
            v-for="link in NAV_LINKS"
            :key="link.to"
            :to="link.to"
            class="px-3.5 py-1.5 rounded-full text-[13.5px] transition-colors whitespace-nowrap"
            :class="
              isActive(link.to)
                ? 'text-[var(--ink-primary)] font-medium bg-[var(--bg-subtle)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
            "
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <a
          :href="OFFICIAL_CONTACTS.gitlabOrg"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] hover:border-[var(--ink-primary)] text-[13px] font-medium text-[var(--ink-primary)] backdrop-blur-md transition-colors whitespace-nowrap"
        >
          <span>GitLab</span>
          <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)]" />
        </a>
        <NuxtLink
          to="/downloads"
          class="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-[13px] font-medium transition-colors whitespace-nowrap"
        >
          <span>Downloads</span>
          <Download class="w-3.5 h-3.5" />
        </NuxtLink>
        <UiThemeToggle />
        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-[var(--ink-primary)] transition-colors cursor-pointer"
          aria-label="Open navigation menu"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav-drawer"
          @click="mobileOpen = true"
        >
          <Menu class="w-4 h-4" />
        </button>
      </div>
    </div>

    <LayoutMobileNavigation v-model:open="mobileOpen" />
  </header>
</template>
