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
        : 'bg-transparent border-b border-transparent'
    "
  >
    <div class="site-container flex items-center justify-between h-16 gap-6">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2.5 shrink-0"
        aria-label="Snigdha OS Home"
      >
        <UiBrandMark :size="24" />
        <span class="font-medium tracking-[-0.02em] text-[15px] text-[var(--ink-primary)]">
          Snigdha OS
        </span>
      </NuxtLink>

      <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-4 xl:gap-6">
        <NuxtLink
          v-for="link in NAV_LINKS"
          :key="link.to"
          :to="link.to"
          class="relative py-1 text-[13.5px] transition-colors whitespace-nowrap"
          :class="
            isActive(link.to)
              ? 'text-[var(--ink-primary)] font-medium'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
        >
          <span>{{ link.label }}</span>
          <span
            v-if="isActive(link.to)"
            class="absolute left-0 right-0 -bottom-[2px] h-px bg-[var(--accent)]"
            aria-hidden="true"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <UiThemeToggle />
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
