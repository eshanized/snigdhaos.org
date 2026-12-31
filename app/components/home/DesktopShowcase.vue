<script setup lang="ts">
const split = ref(54)

function onRangeInput(e: Event) {
  split.value = Number((e.target as HTMLInputElement).value)
}
</script>

<template>
  <section class="py-20 sm:py-28 lg:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <div class="site-container">
      <AnimationReveal>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div class="lg:col-span-7">
            <p class="text-[13px] font-medium text-[var(--ink-brand)] mb-3">Desktop experience</p>
            <h2 class="font-display text-[2.4rem] sm:text-5xl lg:text-[3.4rem] leading-[1.04] tracking-[-0.025em] text-[var(--ink-primary)]">
              Crafted for both light and shadow.
            </h2>
          </div>
          <p class="lg:col-span-5 text-base leading-[1.68] text-[var(--ink-secondary)] max-w-[46ch] lg:justify-self-end">
            Built as modular split packages on KDE Plasma 6 — custom C++ KDecoration3 window borders, seven lightweight QtQuick plasmoids, and paired Dark Obsidian and Light Pearl palettes.
          </p>
        </div>
      </AnimationReveal>

      <!-- Interactive real Dark Obsidian / Light Pearl comparison -->
      <AnimationReveal :delay="0.06">
        <div class="relative aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden surface-frame bg-[#080a0f] select-none">
          <!-- Bottom layer: Light Pearl -->
          <img
            :src="useAssetUrl('/screenshots/eclipse/desktop-light.webp')"
            alt="Snigdha OS Eclipse Light Pearl KDE Plasma 6.8.4 live desktop"
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover object-top"
          >
          <!-- Top clipped layer: Dark Obsidian -->
          <div
            class="absolute inset-0 overflow-hidden"
            :style="{ clipPath: `inset(0 ${100 - split}% 0 0)` }"
          >
            <img
              :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
              alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 live desktop"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover object-top"
            >
          </div>

          <!-- Hairline divider -->
          <div
            class="pointer-events-none absolute top-0 bottom-0 w-px bg-white/80"
            :style="{ left: `${split}%` }"
            aria-hidden="true"
          >
            <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#090b10]/85 border border-white/70 flex items-center justify-center">
              <span class="block w-1.5 h-1.5 rounded-full bg-[#6495ed]" />
            </div>
          </div>

          <!-- Accessible drag input -->
          <input
            type="range"
            min="8"
            max="92"
            :value="split"
            aria-label="Compare Dark Obsidian and Light Pearl Plasma 6 desktops"
            class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            @input="onRangeInput"
          >
        </div>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <div class="flex items-center gap-4">
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-[var(--ink-primary)]"
              :class="split > 75 ? 'text-[var(--ink-primary)] font-medium' : ''"
              @click="split = 92"
            >
              Dark Obsidian
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-[var(--ink-primary)]"
              :class="split < 25 ? 'text-[var(--ink-primary)] font-medium' : ''"
              @click="split = 8"
            >
              Light Pearl
            </button>
          </div>
          <p>Drag to compare Dark Obsidian (2026.12.31) and Light Pearl (2026.12.30, includes live-session gate notices).</p>
        </div>
      </AnimationReveal>

      <!-- Asymmetric detail spread — open air, no cards -->
      <div class="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <AnimationReveal class="lg:col-span-7">
          <figure>
            <div class="aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/eclipse/kdecoration.webp')"
                alt="Plasma System Settings showing custom native C++ SnigdhaOS KDecoration3 window plugin"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top"
              >
            </div>
            <figcaption class="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-t border-[var(--border-subtle)] pt-3">
              <span class="text-sm font-medium text-[var(--ink-primary)]">Native C++ KDecoration3 window plugin</span>
              <span class="text-xs text-[var(--ink-muted)]">Compositor-native corners, 1px hairline outline, cached shadows</span>
            </figcaption>
          </figure>
        </AnimationReveal>

        <AnimationReveal class="lg:col-span-5 space-y-10" :delay="0.08">
          <figure>
            <div class="aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/eclipse/dolphin-dark.webp')"
                alt="Dolphin file manager styled with Snigdha OS Dark Obsidian color scheme and Órbita Libre icons"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top"
              >
            </div>
            <figcaption class="mt-3 pt-3 border-t border-[var(--border-subtle)]">
              <p class="text-sm font-medium text-[var(--ink-primary)]">Órbita Libre icon suite</p>
              <p class="text-xs text-[var(--ink-muted)] mt-1">1,126+ SVGs spanning dark and high-contrast light companion themes.</p>
            </figcaption>
          </figure>

          <div class="pt-2">
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Every visual layer stays cleanly removable — switch between three panel layouts or revert to stock KWin Blur without touching dotfiles.
            </p>
            <NuxtLink
              to="/desktop"
              class="inline-block mt-4 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              Inspect the desktop gallery
            </NuxtLink>
          </div>
        </AnimationReveal>
      </div>
    </div>
  </section>
</template>
