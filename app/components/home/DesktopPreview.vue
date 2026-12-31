<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'

interface PreviewSlide {
  id: string
  label: string
  src: string
  alt: string
  caption: string
}

const SLIDES: PreviewSlide[] = [
  {
    id: 'dark',
    label: 'Dark Obsidian',
    src: '/screenshots/eclipse/desktop-dark.webp',
    alt: 'Real screenshot of Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop',
    caption: 'Snigdha OS Eclipse 2026.12.31 — Dark Obsidian desktop (KDE Plasma 6.8.4, Wayland).',
  },
  {
    id: 'light',
    label: 'Light Pearl',
    src: '/screenshots/eclipse/desktop-light.webp',
    alt: 'Real screenshot of Snigdha OS Eclipse Light Pearl KDE Plasma 6.8.4 desktop',
    caption: 'Light Pearl preset from the 2026.12.30 live build (shows live-session gate notifications).',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    src: '/screenshots/eclipse/app-launcher.webp',
    alt: 'Real screenshot of Snigdha OS Eclipse custom application launcher',
    caption: 'Custom frosted QtQuick/QML application launcher running in Plasma 6.8.4.',
  },
  {
    id: 'control',
    label: 'Control Center',
    src: '/screenshots/eclipse/control-center.webp',
    alt: 'Real screenshot of Snigdha OS Eclipse custom Control Center popup',
    caption: 'Control Center plasmoid for theme switching, screenshots, terminal, and session controls.',
  },
  {
    id: 'welcome',
    label: 'Welcome',
    src: '/screenshots/eclipse/welcome.webp',
    alt: 'Real screenshot of Snigdha OS Welcome application running on Kernel 7.3.11-arch1-2',
    caption: 'Snigdha OS Welcome app reporting Linux 7.3.11-arch1-2, x86_64, KDE Plasma.',
  },
]

const props = withDefaults(
  defineProps<{
    interactive?: boolean
    initialSlide?: string
    showCaption?: boolean
  }>(),
  {
    interactive: true,
    initialSlide: 'dark',
    showCaption: true,
  },
)

const activeId = ref(props.initialSlide)
const current = computed(() => SLIDES.find(s => s.id === activeId.value) || SLIDES[0]!)
</script>

<template>
  <div class="space-y-3">
    <div
      class="relative aspect-[16/10] w-full rounded-[20px] border border-[var(--border-strong)] overflow-hidden bg-[#0b0d11]"
      style="box-shadow: var(--shadow-frame);"
    >
      <AnimatePresence mode="wait">
        <Motion
          :key="current.id"
          :initial="{ opacity: 0, scale: 1.015 }"
          :animate="{ opacity: 1, scale: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }"
          class="absolute inset-0"
        >
          <img
            :src="useAssetUrl(current.src)"
            :alt="current.alt"
            width="1280"
            height="800"
            class="w-full h-full object-cover object-top"
            :loading="activeId === initialSlide ? 'eager' : 'lazy'"
            decoding="async"
          >
        </Motion>
      </AnimatePresence>
    </div>

    <div v-if="interactive" class="flex flex-wrap items-center justify-between gap-2 px-0.5">
      <div
        class="flex flex-wrap items-center gap-5 border-b border-[var(--border-subtle)]"
        role="tablist"
        aria-label="Real Eclipse desktop captures"
      >
        <button
          v-for="slide in SLIDES"
          :key="slide.id"
          type="button"
          role="tab"
          :aria-selected="activeId === slide.id"
          class="relative pb-2 text-[13px] transition-colors cursor-pointer whitespace-nowrap"
          :class="
            activeId === slide.id
              ? 'text-[var(--ink-primary)] font-medium'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          "
          @click="activeId = slide.id"
        >
          <span>{{ slide.label }}</span>
          <span
            v-if="activeId === slide.id"
            class="absolute left-0 right-0 bottom-0 h-px bg-[var(--accent)]"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <p v-if="showCaption" class="text-[11.5px] text-[var(--ink-muted)] px-0.5">
      {{ current.caption }}
    </p>
  </div>
</template>
