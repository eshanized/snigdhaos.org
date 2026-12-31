<script setup lang="ts">
import { Motion } from 'motion-v'
import { ArrowRight, Download } from 'lucide-vue-next'

interface HeroView {
  id: 'desktop' | 'launcher' | 'control' | 'installer' | 'terminal'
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
    caption: 'Eclipse 2026.12.31 — KDE Plasma 6.8.4 on Wayland',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    src: '/screenshots/eclipse/app-launcher.webp',
    alt: 'Snigdha OS Eclipse custom frosted QtQuick application launcher',
    caption: 'Custom frosted QtQuick application launcher',
  },
  {
    id: 'control',
    label: 'Control Center',
    src: '/screenshots/eclipse/control-center.webp',
    alt: 'Snigdha OS Eclipse Control Center quick-settings popup',
    caption: 'Quick theme switching, capture, and session controls',
  },
  {
    id: 'installer',
    label: 'Calamares',
    src: '/screenshots/eclipse/calamares-welcome.webp',
    alt: 'Snigdha OS Eclipse branded Calamares installer welcome screen',
    caption: 'Branded 8-step Calamares installer',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    src: '/screenshots/eclipse/fastfetch.webp',
    alt: 'Konsole running zsh, Starship prompt, and fastfetch inside Snigdha OS Eclipse',
    caption: 'Linux 7.3.11-arch1-2 · 945 pacman packages · zsh 5.9.3',
  },
]

const activeId = ref<HeroView['id']>('desktop')
const activeView = computed(() => VIEWS.find(v => v.id === activeId.value) ?? VIEWS[0]!)
</script>

<template>
  <section class="relative overflow-x-clip hero-canvas -mt-16 pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24">
    <div class="site-container relative">
      <!-- Centered calm announcement pill + headline + paired actions -->
      <div class="max-w-3xl mx-auto text-center">
        <Motion
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }"
          class="mb-7 inline-flex"
        >
          <NuxtLink
            to="/desktop"
            class="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-md text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-brand)] transition-colors"
            style="box-shadow: var(--shadow-glass);"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>Eclipse 2026.12.31 live captures are now online</span>
            <ArrowRight class="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:translate-x-0.5 transition-transform" />
          </NuxtLink>
        </Motion>

        <Motion
          as="h1"
          :initial="{ opacity: 0, y: 14 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }"
          class="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[var(--ink-primary)] text-balance"
        >
          Snigdha OS
          <br>
          Arch Linux, refined
        </Motion>

        <Motion
          as="p"
          :initial="{ opacity: 0, y: 12 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }"
          class="mt-6 text-[1.0625rem] sm:text-[1.15rem] leading-[1.6] text-[var(--ink-secondary)] max-w-[50ch] mx-auto text-balance"
        >
          KDE Plasma 6 on Wayland, an amnesic Tor live OS, a WSL developer rootfs, and thirteen native system tools.
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }"
          class="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <NuxtLink to="/downloads" class="btn-primary px-6">
            <span>Downloads</span>
            <Download class="w-4 h-4" />
          </NuxtLink>
          <NuxtLink to="/editions/eclipse" class="btn-quiet px-5">
            <span>Explore Eclipse</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </Motion>

        <!-- Quiet inline target strip echoing antigravity.google's pill bar -->
        <Motion
          :initial="{ opacity: 0, y: 8 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }"
          class="mt-8 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md text-[13px] text-[var(--ink-secondary)]"
          style="box-shadow: var(--shadow-glass);"
        >
          <NuxtLink to="/editions/eclipse" class="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap">Eclipse Desktop</NuxtLink>
          <span class="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">/</span>
          <NuxtLink to="/editions/decentralize" class="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap">Decentralize Live</NuxtLink>
          <span class="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">/</span>
          <NuxtLink to="/apps" class="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap">13 Native Tools</NuxtLink>
        </Motion>
      </div>

      <!-- Dominant live product frame rising smoothly into focus -->
      <Motion
        :initial="{ opacity: 0, y: 24 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }"
        class="mt-14 sm:mt-16 max-w-[1080px] mx-auto"
      >
        <div class="relative aspect-[16/10] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden surface-frame bg-[#0b0d11]">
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

        <div class="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
          <div
            class="inline-flex flex-wrap items-center gap-1 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            role="tablist"
            aria-label="Eclipse live desktop captures"
          >
            <button
              v-for="view in VIEWS"
              :key="view.id"
              type="button"
              role="tab"
              :aria-selected="activeId === view.id"
              class="px-3.5 py-1.5 rounded-full text-[13px] transition-colors cursor-pointer whitespace-nowrap"
              :class="
                activeId === view.id
                  ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] font-medium'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              "
              @click="activeId = view.id"
            >
              {{ view.label }}
            </button>
          </div>
          <p class="text-[13px] text-[var(--ink-muted)]">
            {{ activeView.caption }}
          </p>
        </div>
      </Motion>
    </div>
  </section>
</template>
