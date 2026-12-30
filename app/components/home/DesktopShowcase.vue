<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { PLASMA_ECOSYSTEM } from '~/data/catalog'
</script>

<template>
  <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
    <div class="site-container">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <AnimationReveal class="lg:col-span-5 space-y-6">
          <UiSectionHeader
            kicker="Desktop experience"
            title="Liquid Glass styling on KDE Plasma 6"
            description="Built as modular split packages rather than fragile dotfile copies, letting users switch themes, layouts, or fall back to stock KWin Blur cleanly."
          />

          <ul class="space-y-3 pt-2">
            <li class="pb-3 border-b border-[var(--border-subtle)]">
              <p class="text-sm font-semibold text-[var(--ink-primary)]">Native C++ KDecoration3 window plugin</p>
              <p class="text-sm text-[var(--ink-secondary)] mt-0.5">
                Compositor-native rounded corners, 1px hairline outline, cached 9-patch shadows, and automatic dark/light palette adaptation.
              </p>
            </li>
            <li class="pb-3 border-b border-[var(--border-subtle)]">
              <p class="text-sm font-semibold text-[var(--ink-primary)]">7 custom QtQuick/QML plasmoids</p>
              <p class="text-sm text-[var(--ink-secondary)] mt-0.5">
                {{ PLASMA_ECOSYSTEM.plasmoids.map(p => p.name).join(', ') }} — designed to stay lightweight under Wayland.
              </p>
            </li>
            <li class="pb-3 border-b border-[var(--border-subtle)]">
              <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ PLASMA_ECOSYSTEM.iconTheme.name }}</p>
              <p class="text-sm text-[var(--ink-secondary)] mt-0.5">
                {{ PLASMA_ECOSYSTEM.iconTheme.svgCount }} SVGs spanning dark and high-contrast light companion icon themes.
              </p>
            </li>
          </ul>

          <NuxtLink
            to="/desktop"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 pt-1"
          >
            <span>Explore the Plasma 6 desktop</span>
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </NuxtLink>
        </AnimationReveal>

        <AnimationReveal class="lg:col-span-7" :delay="0.1">
          <div class="rounded-2xl surface-card p-5 sm:p-6 space-y-5">
            <HomeDesktopPreview initial-slide="light" />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <figure class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <img
                  :src="useAssetUrl('/screenshots/eclipse/dolphin-dark.webp')"
                  alt="Dolphin file manager styled with SnigdhaOS Dark Obsidian theme"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top"
                >
                <figcaption class="px-3 py-2 text-[11px] text-[var(--ink-muted)]">Dolphin · Dark Obsidian</figcaption>
              </figure>
              <figure class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <img
                  :src="useAssetUrl('/screenshots/eclipse/kdecoration.webp')"
                  alt="Plasma System Settings showing custom SnigdhaOS KDecoration3 window decoration selected"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top"
                >
                <figcaption class="px-3 py-2 text-[11px] text-[var(--ink-muted)]">KDecoration3 · System Settings</figcaption>
              </figure>
            </div>
          </div>
        </AnimationReveal>
      </div>
    </div>
  </section>
</template>
