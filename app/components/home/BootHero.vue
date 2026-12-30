<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { BOOT_TARGETS, type BootTarget } from '~/data/catalog'

const activeId = ref<BootTarget['id']>('eclipse')
const activeTarget = computed(() => BOOT_TARGETS.find(t => t.id === activeId.value) ?? BOOT_TARGETS[0]!)

function onMenuKeydown(e: KeyboardEvent) {
  const idx = BOOT_TARGETS.findIndex(t => t.id === activeId.value)
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault()
    activeId.value = BOOT_TARGETS[(idx + 1) % BOOT_TARGETS.length]!.id
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault()
    activeId.value = BOOT_TARGETS[(idx - 1 + BOOT_TARGETS.length) % BOOT_TARGETS.length]!.id
  }
}
</script>

<template>
  <section class="relative overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <!-- Restrained blueprint / ceramic atmosphere derived from Snigdha's own 8K renders -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        :src="useAssetUrl('/artwork/brandmark-blueprint.webp')"
        alt=""
        class="hidden dark:block w-full h-full object-cover object-right opacity-[0.14]"
      >
      <img
        :src="useAssetUrl('/artwork/brandmark-negative-space.webp')"
        alt=""
        class="block dark:hidden w-full h-full object-cover object-right opacity-[0.28]"
      >
      <div class="absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)] via-[var(--bg-canvas)]/88 to-[var(--bg-canvas)]/55" />
      <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
    </div>

    <div class="site-container relative py-10 sm:py-14 lg:py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <!-- Left 5 cols: Identity + GRUB-inspired Boot Entry Selector -->
        <div class="lg:col-span-5 space-y-6">
          <div>
            <h1 class="font-display-wide text-[clamp(2.85rem,5.2vw,4.4rem)] leading-[0.96] tracking-[0.01em] text-[var(--ink-primary)]">
              Snigdha OS
            </h1>
            <p class="mt-3.5 text-[1.03125rem] sm:text-[1.09375rem] leading-[1.52] text-[var(--ink-secondary)] max-w-[44ch]">
              Arch Linux engineered to prove its own state. Three runtime targets, native Rust &amp; Qt tools, and transparent release gates.
            </p>
          </div>

          <!-- GRUB-style interactive boot selector echoing 01-grub-menu.png -->
          <div class="border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-md rounded-[6px] overflow-hidden">
            <div class="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70">
              <span class="font-mono text-[11.5px] text-[var(--ink-muted)]">select boot target</span>
              <span class="font-mono text-[11px] text-[var(--ink-muted)]">↑ ↓ switch</span>
            </div>

            <div
              role="tablist"
              aria-label="Snigdha OS boot targets"
              class="divide-y divide-[var(--border-subtle)]"
              @keydown="onMenuKeydown"
            >
              <button
                v-for="target in BOOT_TARGETS"
                :key="target.id"
                type="button"
                role="tab"
                :aria-selected="activeId === target.id"
                class="w-full text-left px-3.5 py-3 flex items-start justify-between gap-3 transition-colors cursor-pointer relative"
                :class="
                  activeId === target.id
                    ? 'bg-[var(--focus-soft)]'
                    : 'hover:bg-[var(--bg-subtle)]'
                "
                @click="activeId = target.id"
              >
                <span
                  v-if="activeId === target.id"
                  class="absolute left-0 top-0 bottom-0 w-[3px]"
                  :style="{ backgroundColor: target.accent }"
                  aria-hidden="true"
                />
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span
                      class="font-mono text-xs shrink-0"
                      :style="{ color: activeId === target.id ? 'var(--ink-focus)' : 'var(--ink-muted)' }"
                      aria-hidden="true"
                    >
                      {{ activeId === target.id ? '>' : ' ' }}
                    </span>
                    <span class="text-[14px] font-medium text-[var(--ink-primary)] truncate">
                      {{ target.menuLabel }}
                    </span>
                  </div>
                  <p class="mt-0.5 pl-4 text-[12px] text-[var(--ink-secondary)]">
                    {{ target.subtitle }}
                  </p>
                </div>
                <UiStatusBadge :status="target.status" :label="target.statusLabel" compact class="shrink-0 mt-0.5" />
              </button>
            </div>
          </div>

          <p class="text-[13.5px] leading-[1.6] text-[var(--ink-secondary)] max-w-[46ch]">
            {{ activeTarget.summary }}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <NuxtLink :to="activeTarget.ctaTo" class="btn-primary">
              {{ activeTarget.ctaLabel }}
            </NuxtLink>
            <a
              :href="activeTarget.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-outline"
            >
              <span>GitLab source</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <!-- Right 7 cols: KDecoration3-styled Live OS Capture Frame -->
        <div class="lg:col-span-7">
          <div class="kdec-frame rounded-[8px] overflow-hidden">
            <!-- Subtle KDecoration3 window bar -->
            <div class="h-8 px-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="w-2.5 h-2.5 rounded-full bg-[#e88e88]/80" />
                <span class="w-2.5 h-2.5 rounded-full bg-[#e0b06e]/80" />
                <span class="w-2.5 h-2.5 rounded-full bg-[#72dad0]/80" />
              </div>
              <span class="font-mono text-[11px] text-[var(--ink-secondary)] truncate px-2">
                {{ activeTarget.menuLabel }} — live capture
              </span>
              <span
                class="w-2 h-2 rounded-full shrink-0"
                :style="{ backgroundColor: activeTarget.accent }"
                aria-hidden="true"
              />
            </div>

            <!-- Cross-faded 16:10 real VM captures -->
            <div class="relative aspect-[16/10] w-full bg-[#080b10] overflow-hidden">
              <img
                v-for="target in BOOT_TARGETS"
                :key="target.id"
                :src="useAssetUrl(target.image)"
                :alt="target.imageAlt"
                width="1280"
                height="800"
                :loading="target.id === 'eclipse' ? 'eager' : 'lazy'"
                :fetchpriority="target.id === 'eclipse' ? 'high' : 'auto'"
                decoding="async"
                class="absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-300"
                :class="activeId === target.id ? 'opacity-100' : 'opacity-0 pointer-events-none'"
              >
            </div>

            <!-- Live monospace machine readout bar -->
            <div class="px-3.5 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <code class="font-mono text-[11.5px] text-[var(--ink-secondary)] break-words">
                {{ activeTarget.metaLine }}
              </code>
              <NuxtLink
                to="/downloads"
                class="font-mono text-[11.5px] text-[var(--ink-focus)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                view proof ledger
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
