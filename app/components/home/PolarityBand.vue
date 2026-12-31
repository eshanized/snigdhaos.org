<script setup lang="ts">
const split = ref(52)
const containerRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)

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
</script>

<template>
  <section class="py-24 sm:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]">
    <div class="site-container">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <UiSectionHeader
          title="Dark Obsidian and Light Pearl, in sync"
          description="Compare real KDE Plasma 6.8.4 desktop captures. Both presets share native KDecoration3 window chrome, 7 custom QML plasmoids, and Órbita Libre 4.5 icons."
        />
        <div class="inline-flex items-center gap-1 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] shrink-0 self-start lg:self-auto">
          <button
            type="button"
            class="px-4 py-1.5 rounded-full text-[13px] transition-colors cursor-pointer"
            :class="split >= 85 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] font-medium' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 92"
          >
            Dark
          </button>
          <button
            type="button"
            class="px-4 py-1.5 rounded-full text-[13px] transition-colors cursor-pointer"
            :class="split > 15 && split < 85 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] font-medium' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 50"
          >
            Split
          </button>
          <button
            type="button"
            class="px-4 py-1.5 rounded-full text-[13px] transition-colors cursor-pointer"
            :class="split <= 15 ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] font-medium' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
            @click="split = 8"
          >
            Light
          </button>
        </div>
      </div>

      <div
        ref="containerRef"
        class="relative aspect-[16/10] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden surface-frame bg-[#0b0d11] select-none touch-none"
        @pointerdown="onPointerDown"
      >
          <img
            :src="useAssetUrl('/screenshots/eclipse/desktop-light.webp')"
            alt="Snigdha OS Eclipse Light Pearl KDE Plasma 6.8.4 desktop"
            width="1280"
            height="800"
            loading="eager"
            decoding="async"
            draggable="false"
            class="absolute inset-0 w-full h-full object-cover object-top"
          >
        <div
          class="absolute inset-0 overflow-hidden"
          :style="{ clipPath: `inset(0 ${100 - split}% 0 0)` }"
        >
          <img
            :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
            alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop"
            width="1280"
            height="800"
            loading="eager"
            decoding="async"
            draggable="false"
            class="absolute inset-0 w-full h-full object-cover object-top"
          >
        </div>

        <div
          class="pointer-events-none absolute top-0 bottom-0 w-px bg-white/85"
          :style="{ left: `${split}%` }"
          aria-hidden="true"
        >
          <div class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#121317]/90 border border-white/70 text-white flex items-center justify-center text-xs shadow-lg">
            ↔
          </div>
        </div>

        <input
          v-model.number="split"
          type="range"
          min="4"
          max="96"
          aria-label="Compare Dark Obsidian and Light Pearl desktops"
          class="polarity-range absolute inset-0 w-full h-full opacity-0 z-10"
        >
      </div>

      <div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--ink-muted)] px-1">
        <span>Dark Obsidian (2026.12.31) vs Light Pearl (2026.12.30, retains live-session gate notices)</span>
        <NuxtLink to="/desktop" class="font-medium text-[var(--ink-brand)] hover:underline underline-offset-4">
          Explore full desktop gallery
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
