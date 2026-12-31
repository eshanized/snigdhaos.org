<script setup lang="ts">
import { PLASMA_ECOSYSTEM } from '~/data/catalog'

const split = ref(52)
const containerRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const activeLayout = ref(PLASMA_ECOSYSTEM.layouts[0]!.id)

function setFromClientX(clientX: number) {
  const el = containerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const pct = ((clientX - rect.left) / rect.width) * 100
  split.value = Math.min(96, Math.max(4, Math.round(pct)))
}

function onPointerDown(e: PointerEvent) {
  isDragging.value = true
  setFromClientX(e.clientX)
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value) return
  setFromClientX(e.clientX)
}

function stopDrag() {
  isDragging.value = false
}

onMounted(() => {
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', stopDrag)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', stopDrag)
})

const selectedLayout = computed(() =>
  PLASMA_ECOSYSTEM.layouts.find(l => l.id === activeLayout.value) ?? PLASMA_ECOSYSTEM.layouts[0]!,
)
</script>

<template>
  <section class="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
    <div class="site-container">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
        <div class="lg:col-span-7">
          <UiSectionHeader
            kicker="snigdhaos-theme-sync"
            title="Dark Obsidian and Light Pearl, synced across every layer."
            description="Drag the divider to compare real 1280×800 live captures (Dark Obsidian 2026.12.31 vs Light Pearl 2026.12.30). Both presets share native KDecoration3 window borders, 7 custom QML plasmoids, and Órbita Libre 4.5 icons (3,036 SVGs)."
          />
        </div>
        <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
          <button
            type="button"
            class="px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors cursor-pointer"
            :class="split >= 88 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]' : 'border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 94"
          >
            Dark Obsidian
          </button>
          <button
            type="button"
            class="px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors cursor-pointer"
            :class="split > 15 && split < 88 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]' : 'border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 50"
          >
            50 / 50 split
          </button>
          <button
            type="button"
            class="px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors cursor-pointer"
            :class="split <= 15 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)]' : 'border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 6"
          >
            Light Pearl
          </button>
        </div>
      </div>

      <!-- Interactive Polarity Comparison Lens -->
      <div
        ref="containerRef"
        class="relative aspect-[16/10] max-h-[680px] w-full kdec-frame rounded-[8px] overflow-hidden select-none touch-none"
        @pointerdown="onPointerDown"
      >
        <!-- Base: Light Pearl -->
        <img
          :src="useAssetUrl('/screenshots/eclipse/desktop-light.webp')"
          alt="Snigdha OS Eclipse Light Pearl KDE Plasma 6.8.4 desktop"
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          draggable="false"
          class="absolute inset-0 w-full h-full object-cover object-top"
        >

        <!-- Clipped overlay: Dark Obsidian -->
        <div
          class="absolute inset-0 overflow-hidden"
          :style="{ clipPath: `inset(0 ${100 - split}% 0 0)` }"
        >
          <img
            :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
            alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop"
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            draggable="false"
            class="absolute inset-0 w-full h-full object-cover object-top"
          >
        </div>

        <!-- Crisp divider handle -->
        <div
          class="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--focus)]"
          :style="{ left: `${split}%` }"
          aria-hidden="true"
        >
          <div class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-[4px] bg-[#0d1119]/90 border border-[#72dad0] text-[#72dad0] flex items-center justify-center font-mono text-xs shadow-lg">
            ↔
          </div>
        </div>

        <!-- Accessible range control -->
        <input
          v-model.number="split"
          type="range"
          min="4"
          max="96"
          aria-label="Compare Dark Obsidian and Light Pearl desktops"
          class="polarity-range absolute inset-0 w-full h-full opacity-0 z-10"
        >
      </div>

      <!-- Unobstructed polarity readout strip below frame -->
      <div class="mt-3 flex items-center justify-between font-mono text-[11.5px] text-[var(--ink-muted)]">
        <span class="inline-flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-[2px] bg-[#0d1119] border border-[var(--border-strong)]" aria-hidden="true" />
          Dark Obsidian (#0d1119)
        </span>
        <span class="tabular-nums">{{ split }}% / {{ 100 - split }}%</span>
        <span class="inline-flex items-center gap-2">
          Light Pearl (#f3f5fa)
          <span class="w-2.5 h-2.5 rounded-[2px] bg-[#f3f5fa] border border-[var(--border-strong)]" aria-hidden="true" />
        </span>
      </div>

      <!-- Layout switcher row underneath -->
      <div class="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-4 flex flex-wrap gap-2" role="tablist" aria-label="Switchable desktop layouts">
          <button
            v-for="layout in PLASMA_ECOSYSTEM.layouts"
            :key="layout.id"
            type="button"
            role="tab"
            :aria-selected="activeLayout === layout.id"
            class="px-3 py-1.5 rounded-[4px] border text-xs font-mono transition-colors cursor-pointer"
            :class="
              activeLayout === layout.id
                ? 'border-[var(--focus)] bg-[var(--focus-soft)] text-[var(--ink-focus)]'
                : 'border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            @click="activeLayout = layout.id"
          >
            {{ layout.id }}
          </button>
        </div>
        <div class="lg:col-span-5">
          <p class="text-sm font-medium text-[var(--ink-primary)]">{{ selectedLayout.name }}</p>
          <p class="text-sm text-[var(--ink-secondary)] mt-1 leading-relaxed">{{ selectedLayout.description }}</p>
        </div>
        <div class="lg:col-span-3 lg:text-right">
          <NuxtLink to="/desktop" class="btn-outline">
            Explore full gallery
          </NuxtLink>
        </div>
      </div>

      <p class="mt-4 text-xs text-[var(--ink-muted)] leading-relaxed">
        Honest capture note: the Light Pearl live capture retains the real live-session Updater and installer gate notifications rather than hiding them.
      </p>
    </div>
  </section>
</template>
