<script setup lang="ts">
import { Menu } from 'lucide-vue-next'
import { NAV_LINKS } from '~/data/catalog'

const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function handleScroll() {
  scrolled.value = window.scrollY > 8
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
    class="sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-200"
    :class="
      scrolled
        ? 'bg-[var(--bg-header)] border-[var(--border-subtle)] backdrop-blur-xl'
        : 'bg-[var(--bg-canvas)]/90 border-[var(--border-subtle)]/60 backdrop-blur-md'
    "
  >
    <div class="site-container flex items-center justify-between h-14 gap-6">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2.5 shrink-0"
        aria-label="Snigdha OS Home"
      >
        <UiBrandMark :size="22" />
        <span class="font-display text-[17px] tracking-[0.02em] text-[var(--ink-primary)]">
          Snigdha OS
        </span>
      </NuxtLink>

      <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-1">
        <NuxtLink
          v-for="link in NAV_LINKS"
          :key="link.to"
          :to="link.to"
          class="relative px-3 py-1.5 rounded-[4px] text-[13px] transition-colors whitespace-nowrap"
          :class="
            isActive(link.to)
              ? 'text-[var(--ink-primary)] font-medium bg-[var(--focus-soft)]'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
          "
        >
          <span>{{ link.label }}</span>
          <span
            v-if="isActive(link.to)"
            class="absolute left-3 right-3 -bottom-[13px] h-[2px] bg-[var(--focus)]"
            aria-hidden="true"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <UiThemeToggle />
        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-[var(--ink-primary)] transition-colors cursor-pointer"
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
