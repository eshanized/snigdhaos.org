<script setup lang="ts">
import { Motion } from 'motion-v'
import { Download, Menu } from 'lucide-vue-next'
import { NAV_LINKS } from '~/data/catalog'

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
    class="sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200"
    :class="
      scrolled
        ? 'bg-[var(--bg-glass)] border-b border-[var(--border-subtle)] backdrop-blur-xl'
        : 'bg-[var(--bg-canvas)]/80 border-b border-transparent backdrop-blur-md'
    "
  >
    <div class="site-container flex items-center justify-between h-16 gap-4">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2.5 group shrink-0"
        aria-label="Snigdha OS Home"
      >
        <UiBrandMark :size="28" :show-plate="false" />
        <span class="font-semibold tracking-[-0.02em] text-[15px] text-[var(--ink-primary)]">
          Snigdha OS
        </span>
      </NuxtLink>

      <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-1">
        <NuxtLink
          v-for="link in NAV_LINKS"
          :key="link.to"
          :to="link.to"
          class="relative px-3 py-1.5 text-[13.5px] font-medium rounded-lg transition-colors"
          :class="
            isActive(link.to)
              ? 'text-[var(--ink-primary)]'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
        >
          <span>{{ link.label }}</span>
          <Motion
            v-if="isActive(link.to)"
            layout-id="active-nav-indicator"
            :transition="{ type: 'spring', stiffness: 420, damping: 36 }"
            class="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-[var(--accent)]"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <UiThemeToggle />
        <NuxtLink
          to="/downloads"
          class="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-[13.5px] font-medium transition-colors"
        >
          <Download class="w-3.5 h-3.5" aria-hidden="true" />
          <span>Releases</span>
        </NuxtLink>
        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-[var(--ink-primary)] transition-colors cursor-pointer"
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
