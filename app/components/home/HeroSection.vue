<script setup lang="ts">
import { Motion } from 'motion-v'

interface HeroView {
  id: 'desktop' | 'launcher' | 'control'
  label: string
  src: string
  alt: string
  caption: string
}

const VIEWS: HeroView[] = [
  {
    id: 'desktop',
    label: 'Desktop',
    src: '/screenshots/eclipse/desktop-dark.webp',
    alt: 'Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop running on Wayland',
    caption: 'Eclipse 2026.12.30 live build — KDE Plasma 6.8.4 on Wayland',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    src: '/screenshots/eclipse/app-launcher.webp',
    alt: 'Snigdha OS Eclipse custom frosted QtQuick application launcher',
    caption: 'Custom QtQuick/QML application launcher in Plasma 6.8.4',
  },
  {
    id: 'control',
    label: 'Control Center',
    src: '/screenshots/eclipse/control-center.webp',
    alt: 'Snigdha OS Eclipse Control Center quick-settings popup',
    caption: 'Control Center plasmoid for appearance, capture, and session controls',
  },
]

const activeId = ref<HeroView['id']>('desktop')
const activeView = computed(() => VIEWS.find(v => v.id === activeId.value) || VIEWS[0]!)

const parallaxY = ref(0)
let rafId: number | null = null

function updateParallax() {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(() => {
    const y = Math.min(window.scrollY, 900)
    parallaxY.value = y * 0.045
    rafId = null
  })
}

onMounted(() => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('scroll', updateParallax, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateParallax)
  if (rafId !== null) window.cancelAnimationFrame(rafId)
})
</script>

<template>
  <section class="relative overflow-x-clip border-b border-[var(--border-subtle)]">
    <!-- Subtle authentic brandmark backdrop (dark/light paired) -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        :src="useAssetUrl('/artwork/brandmark-metallic-heritage.webp')"
        alt=""
        class="hidden dark:block w-full h-full object-cover object-center opacity-[0.22]"
      >
      <img
        :src="useAssetUrl('/artwork/brandmark-negative-space.webp')"
        alt=""
        class="block dark:hidden w-full h-full object-cover object-center opacity-[0.2]"
      >
      <div class="absolute inset-0 bg-gradient-to-b from-[var(--bg-canvas)]/70 via-[var(--bg-canvas)]/78 to-[var(--bg-canvas)]" />
    </div>

    <div class="site-container relative pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-11 lg:pb-16">
      <div class="max-w-3xl mx-auto text-center">
        <Motion
          as="h1"
          :initial="{ opacity: 0, y: 14 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
          class="font-display text-[clamp(3rem,6.2vw,5rem)] leading-[0.98] tracking-[-0.03em] text-[var(--ink-primary)]"
        >
          Linux, with intention.
        </Motion>

        <Motion
          as="p"
          :initial="{ opacity: 0, y: 12 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }"
          class="mt-4 text-base sm:text-[1.0625rem] leading-[1.6] text-[var(--ink-secondary)] max-w-[50ch] mx-auto text-balance"
        >
          An Arch Linux foundation. A considered desktop experience. An ecosystem built with care.
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }"
          class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
        >
          <NuxtLink to="/editions/eclipse" class="btn-primary">
            Explore Eclipse
          </NuxtLink>
          <NuxtLink to="/downloads" class="btn-quiet">
            Browse releases
          </NuxtLink>
        </Motion>
      </div>

      <!-- Dominant real desktop showcase -->
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }"
        class="mt-8 sm:mt-10 max-w-[880px] xl:max-w-[920px] mx-auto"
      >
        <div
          class="relative aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden surface-frame bg-[#080a0f]"
          :style="{ transform: `translate3d(0, ${parallaxY.toFixed(1)}px, 0)` }"
        >
          <img
            v-for="view in VIEWS"
            :key="view.id"
            :src="useAssetUrl(view.src)"
            :alt="view.alt"
            width="1280"
            height="800"
            :loading="view.id === 'desktop' ? 'eager' : 'lazy'"
            :fetchpriority="view.id === 'desktop' ? 'high' : 'auto'"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300"
            :class="activeId === view.id ? 'opacity-100' : 'opacity-0 pointer-events-none'"
          >
        </div>

        <div class="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-0.5">
          <div class="flex items-center gap-6 border-b border-[var(--border-subtle)] sm:border-0" role="tablist" aria-label="Eclipse desktop views">
            <button
              v-for="view in VIEWS"
              :key="view.id"
              type="button"
              role="tab"
              :aria-selected="activeId === view.id"
              class="relative pb-2 sm:pb-1 text-[13px] transition-colors cursor-pointer whitespace-nowrap"
              :class="
                activeId === view.id
                  ? 'text-[var(--ink-primary)] font-medium'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              "
              @click="activeId = view.id"
            >
              <span>{{ view.label }}</span>
              <span
                v-if="activeId === view.id"
                class="absolute left-0 right-0 bottom-0 h-px bg-[var(--accent)]"
                aria-hidden="true"
              />
            </button>
          </div>
          <p class="text-xs text-[var(--ink-muted)]">
            {{ activeView.caption }}
          </p>
        </div>
      </Motion>
    </div>
  </section>
</template>
