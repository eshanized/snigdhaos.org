<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { BOOT_TARGETS, type BootTarget } from '~/data/catalog'

const activeId = ref<BootTarget['id']>('eclipse')
const activeTarget = computed(() => BOOT_TARGETS.find(t => t.id === activeId.value) ?? BOOT_TARGETS[0]!)
</script>

<template>
  <section class="py-24 sm:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]">
    <div class="site-container">
      <UiSectionHeader
        align="center"
        title="Snigdha OS, across every target"
        description="Three Arch Linux delivery targets sharing the same package authority, security posture, and transparent verification gates."
      />

      <!-- Minimal centered pill switcher -->
      <div class="mt-10 flex justify-center">
        <div
          class="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          role="tablist"
          aria-label="Snigdha OS runtime targets"
        >
          <button
            v-for="target in BOOT_TARGETS"
            :key="target.id"
            type="button"
            role="tab"
            :aria-selected="activeId === target.id"
            class="px-5 py-2 rounded-full text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
            :class="
              activeId === target.id
                ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] font-medium'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            @click="activeId = target.id"
          >
            {{ target.menuLabel.replace('Snigdha OS ', '') }}
          </button>
        </div>
      </div>

      <!-- Spacious borderless-feel showcase -->
      <div class="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <div class="space-y-3">
            <UiStatusBadge :status="activeTarget.status" :label="activeTarget.statusLabel" />
            <h3 class="font-display text-3xl sm:text-4xl text-[var(--ink-primary)] tracking-[-0.03em]">
              {{ activeTarget.menuLabel }}
            </h3>
            <p class="text-[15px] font-medium text-[var(--ink-brand)]">
              {{ activeTarget.subtitle }}
            </p>
          </div>

          <p class="text-[1rem] leading-[1.68] text-[var(--ink-secondary)] max-w-[46ch]">
            {{ activeTarget.summary }}
          </p>

          <p class="font-mono text-[12px] leading-relaxed text-[var(--ink-muted)] pt-2 border-t border-[var(--border-subtle)]">
            {{ activeTarget.metaLine }}
          </p>

          <div class="pt-1 flex flex-wrap items-center gap-3">
            <NuxtLink :to="activeTarget.ctaTo" class="btn-primary">
              <span>{{ activeTarget.ctaLabel }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
            <a
              :href="activeTarget.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-outline"
            >
              <span>Source</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden surface-frame bg-[#0b0d11]">
            <img
              v-for="target in BOOT_TARGETS"
              :key="target.id"
              :src="useAssetUrl(target.image)"
              :alt="target.imageAlt"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-300"
              :class="activeId === target.id ? 'opacity-100' : 'opacity-0 pointer-events-none'"
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
