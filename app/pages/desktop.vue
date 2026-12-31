<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { ECLIPSE_GALLERY, PLASMA_ECOSYSTEM, type GalleryItem } from '~/data/catalog'

useSiteSeo({
  title: 'Eclipse Desktop Screenshots',
  image: '/og/eclipse.jpg',
  imageAlt: 'Snigdha OS Eclipse KDE Plasma 6 desktop screenshots',
  description:
    'Explore real screenshots of the Snigdha OS Eclipse KDE Plasma 6.8.4 desktop: Dark Obsidian and Light Pearl presets, custom launcher, Control Center, KRunner, Calamares installer, GRUB, Plymouth, Dolphin, and system tools.',
  path: '/desktop',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Desktop', path: '/desktop' },
  ],
})

const selectedCategory = ref<'All' | GalleryItem['category']>('All')
const galleryCategories: Array<'All' | GalleryItem['category']> = ['All', 'Desktop', 'Boot & System', 'Apps & Utilities', 'Terminal']

const filteredGallery = computed(() =>
  selectedCategory.value === 'All'
    ? ECLIPSE_GALLERY
    : ECLIPSE_GALLERY.filter(item => item.category === selectedCategory.value),
)

const lightboxIdx = ref<number | null>(null)
const activeItem = computed(() =>
  lightboxIdx.value !== null ? filteredGallery.value[lightboxIdx.value] ?? null : null,
)

function openLightbox(idx: number) {
  lightboxIdx.value = idx
}

function closeLightbox() {
  lightboxIdx.value = null
}

function stepLightbox(delta: number) {
  if (lightboxIdx.value === null || filteredGallery.value.length === 0) return
  lightboxIdx.value = (lightboxIdx.value + delta + filteredGallery.value.length) % filteredGallery.value.length
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIdx.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowRight') stepLightbox(1)
  else if (e.key === 'ArrowLeft') stepLightbox(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const wallpaperRepos = [
  {
    name: 'Abstract Collection',
    detail: '20-piece 8K UHD (7680×4320, 16:9 sRGB PNG) collection crafted in the Obsidian & Alabaster visual identity.',
    url: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/abstract',
  },
  {
    name: 'Nature Landscapes',
    detail: '8K UHD atmospheric landscape collection packaged for KDE Plasma 6.',
    url: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/nature',
  },
  {
    name: 'Brandmark Collection',
    detail: '20-piece 8K UHD brandmark wallpapers built around the official #6495ED vector logo.',
    url: 'https://gitlab.com/SnigdhaOS/desktop/assets/branding/brandmark',
  },
]
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Desktop', path: '/desktop' }]" />

      <div class="max-w-3xl mb-12">
        <UiSectionHeader
          as="h1"
          kicker="Desktop experience"
          title="Liquid Glass KDE Plasma 6, packaged cleanly"
          description="Modular split packages delivering Dark Obsidian and Light Pearl themes, native KDecoration3 window borders, 7 custom QML plasmoids, and Órbita Libre 4.5 icons."
        />
        <div class="flex flex-wrap gap-3 mt-6">
          <a
            :href="PLASMA_ECOSYSTEM.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
          >
            <span>Plasma 6 repository</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
          <a
            :href="PLASMA_ECOSYSTEM.glassPackageUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
          >
            <span>KWin Effects Glass recipe</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
        </div>
      </div>

      <!-- Large interactive showcase -->
      <AnimationReveal>
        <div class="rounded-2xl surface-card p-5 sm:p-8 mb-16">
          <HomeDesktopPreview initial-slide="dark" />
          <p class="mt-3 text-xs text-[var(--ink-muted)] leading-relaxed">
            Real 1280×800 captures from the Eclipse 2026.12.31 live session (with retained 2026.12.30 captures where newer equivalents are pending) running KDE Plasma 6.8.4 (Wayland) on Kernel 7.3.11-arch1-2.
          </p>
        </div>
      </AnimationReveal>

      <!-- Real Screenshot Gallery -->
      <section class="py-12 border-t border-[var(--border-subtle)]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 class="font-display text-3xl text-[var(--ink-primary)]">Real Eclipse captures</h2>
            <p class="text-sm text-[var(--ink-secondary)] mt-1">Click any screenshot to inspect full-size. Use arrow keys or Escape to navigate.</p>
          </div>
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter desktop gallery">
            <button
              v-for="cat in galleryCategories"
              :key="cat"
              type="button"
              class="px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
              :class="
                selectedCategory === cat
                  ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              "
              @click="selectedCategory = cat; lightboxIdx = null"
            >
              {{ cat }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <button
            v-for="(item, idx) in filteredGallery"
            :key="item.id"
            type="button"
            class="group text-left rounded-[20px] surface-card overflow-hidden hover:border-[var(--border-strong)] transition-colors flex flex-col cursor-pointer"
            @click="openLightbox(idx)"
          >
            <div class="aspect-[16/10] w-full bg-[#0a0f18] overflow-hidden border-b border-[var(--border-subtle)]">
              <img
                :src="useAssetUrl(item.src)"
                :alt="item.alt"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
              >
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <p class="text-[11px] font-medium text-[var(--ink-brand)] mb-1">{{ item.category }}</p>
                <h3 class="text-sm font-semibold text-[var(--ink-primary)]">{{ item.title }}</h3>
                <p class="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">{{ item.caption }}</p>
              </div>
              <p v-if="item.note" class="text-[11px] text-[var(--status-warn)]">{{ item.note }}</p>
            </div>
          </button>
        </div>

        <!-- Lightbox Dialog -->
        <Teleport to="body">
          <AnimatePresence>
      <div v-if="activeItem" class="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true" :aria-label="activeItem.title">
              <Motion
                :initial="{ opacity: 0 }"
                :animate="{ opacity: 1 }"
                :exit="{ opacity: 0 }"
                class="absolute inset-0 bg-black/82 backdrop-blur-sm"
                @click="closeLightbox"
              />
              <Motion
                :initial="{ opacity: 0, scale: 0.96 }"
                :animate="{ opacity: 1, scale: 1 }"
                :exit="{ opacity: 0, scale: 0.96 }"
                :transition="{ duration: 0.2 }"
                class="relative z-10 w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0e131b] overflow-hidden shadow-2xl"
              >
                <div class="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/10">
                  <div class="min-w-0">
                    <h3 class="text-sm font-semibold text-white truncate">{{ activeItem.title }}</h3>
                    <p class="text-xs text-slate-400 truncate">{{ activeItem.caption }}</p>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      class="w-8 h-8 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                      aria-label="Previous screenshot"
                      @click="stepLightbox(-1)"
                    >
                      <ChevronLeft class="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      class="w-8 h-8 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                      aria-label="Next screenshot"
                      @click="stepLightbox(1)"
                    >
                      <ChevronRight class="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      class="w-8 h-8 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                      aria-label="Close preview"
                      @click="closeLightbox"
                    >
                      <X class="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div class="bg-[#080b10]">
                  <img
                    :src="useAssetUrl(activeItem.src)"
                    :alt="activeItem.alt"
                    width="1280"
                    height="800"
                    class="w-full max-h-[75vh] object-contain mx-auto"
                  >
                </div>
                <p v-if="activeItem.note" class="px-5 py-2.5 text-xs text-amber-300 border-t border-white/10">
                  {{ activeItem.note }}
                </p>
              </Motion>
            </div>
          </AnimatePresence>
        </Teleport>
      </section>

      <!-- Layouts -->
      <section class="py-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-8">Three switchable desktop layouts</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="layout in PLASMA_ECOSYSTEM.layouts" :key="layout.id" class="rounded-2xl surface-card p-6">
            <p class="font-mono text-xs text-[var(--ink-brand)] mb-2">{{ layout.id }}</p>
            <h3 class="text-lg font-semibold text-[var(--ink-primary)] mb-2">{{ layout.name }}</h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ layout.description }}</p>
          </div>
        </div>
      </section>

      <!-- 7 Custom Plasmoids -->
      <section class="py-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-3">Custom QtQuick / QML plasmoids</h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-8 max-w-2xl">
          Seven modular widgets shipped inside <code class="font-mono text-[var(--ink-primary)]">snigdhaos-plasma-extensions</code> alongside the Aurora live wallpaper plugin, Alt+Tab card switcher, and SmartFloat KWin script.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="item in PLASMA_ECOSYSTEM.plasmoids"
            :key="item.name"
            class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <p class="font-mono text-sm font-semibold text-[var(--ink-brand)]">{{ item.name }}</p>
            <p class="text-xs text-[var(--ink-secondary)] mt-1">{{ item.role }}</p>
          </div>
        </div>
      </section>

      <!-- Split Packages -->
      <section class="py-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">Modular split packages</h2>
        <div class="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <div
            v-for="pkg in PLASMA_ECOSYSTEM.packages"
            :key="pkg.name"
            class="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
          >
            <code class="md:col-span-4 font-mono text-sm font-semibold text-[var(--ink-brand)]">{{ pkg.name }}</code>
            <p class="md:col-span-8 text-sm leading-relaxed text-[var(--ink-secondary)]">{{ pkg.detail }}</p>
          </div>
        </div>
      </section>

      <!-- Wallpapers & Brand Assets -->
      <section class="py-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">8K wallpaper & brandmark collections</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            v-for="wp in wallpaperRepos"
            :key="wp.url"
            :href="wp.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group rounded-2xl surface-card p-6 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
          >
            <div>
              <div class="flex items-start justify-between gap-2 mb-2">
                <h3 class="text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
                  {{ wp.name }}
                </h3>
                <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] shrink-0" />
              </div>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ wp.detail }}</p>
            </div>
            <p class="mt-4 font-mono text-xs text-[var(--ink-muted)]">7680 × 4320 · sRGB PNG</p>
          </a>
        </div>
      </section>

      <!-- theme-sync CLI -->
      <section class="pt-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">Safe theme profile switching</h2>
        <div class="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-6 space-y-4">
          <div v-for="cmd in PLASMA_ECOSYSTEM.themeSyncCommands" :key="cmd.cmd" class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)]">
            <code class="font-mono text-xs sm:text-sm text-[var(--ink-brand)] break-all">{{ cmd.cmd }}</code>
            <span class="text-xs text-[var(--ink-muted)] sm:text-right">{{ cmd.desc }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
