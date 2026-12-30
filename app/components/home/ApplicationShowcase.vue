<script setup lang="ts">
import { Terminal } from 'lucide-vue-next'
import { APPS_CATALOG } from '~/data/catalog'

const atlas = APPS_CATALOG.find(a => a.slug === 'atlas')!
const devstudio = APPS_CATALOG.find(a => a.slug === 'devstudio')!
const otherApps = APPS_CATALOG.filter(a => a.slug !== 'atlas' && a.slug !== 'devstudio')
</script>

<template>
  <section class="py-20 sm:py-28 lg:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <div class="site-container">
      <AnimationReveal>
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div class="max-w-xl">
            <p class="text-[13px] font-medium text-[var(--ink-brand)] mb-3">First-party applications</p>
            <h2 class="font-display text-[2.4rem] sm:text-5xl leading-[1.05] tracking-[-0.025em] text-[var(--ink-primary)]">
              Native tools for the work underneath.
            </h2>
          </div>
          <NuxtLink to="/apps" class="text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 shrink-0">
            Browse all {{ APPS_CATALOG.length }} applications
          </NuxtLink>
        </div>
      </AnimationReveal>

      <!-- Feature 1: Atlas (image left, copy right) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-[var(--border-subtle)]">
        <AnimationReveal class="lg:col-span-7">
          <NuxtLink :to="`/apps/${atlas.slug}`" class="block group">
            <div class="aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden surface-frame bg-[#080a0f]">
              <img
                v-if="atlas.screenshot"
                :src="useAssetUrl(atlas.screenshot.src)"
                :alt="atlas.screenshot.alt"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              >
            </div>
          </NuxtLink>
        </AnimationReveal>

        <AnimationReveal class="lg:col-span-5 space-y-5" :delay="0.06">
          <div class="flex items-center gap-3.5">
            <img
              v-if="atlas.icon"
              :src="useAssetUrl(atlas.icon)"
              :alt="`${atlas.name} icon`"
              width="40"
              height="40"
              loading="lazy"
              class="w-10 h-10 rounded-lg"
            >
            <div>
              <h3 class="text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">{{ atlas.name }}</h3>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">{{ atlas.category }}</p>
            </div>
          </div>

          <p class="text-base leading-[1.68] text-[var(--ink-secondary)]">
            {{ atlas.summary }}
          </p>

          <p class="font-mono text-xs text-[var(--ink-muted)]">
            {{ atlas.stack.join(' · ') }}
          </p>

          <NuxtLink
            :to="`/apps/${atlas.slug}`"
            class="inline-block text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 pt-1"
          >
            Inspect Atlas
          </NuxtLink>
        </AnimationReveal>
      </div>

      <!-- Feature 2: DevStudio (copy left, image right) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-20 border-b border-[var(--border-subtle)]">
        <AnimationReveal class="lg:col-span-5 space-y-5 order-2 lg:order-1">
          <div class="flex items-center gap-3.5">
            <img
              v-if="devstudio.icon"
              :src="useAssetUrl(devstudio.icon)"
              :alt="`${devstudio.name} icon`"
              width="40"
              height="40"
              loading="lazy"
              class="w-10 h-10 rounded-lg"
            >
            <div>
              <h3 class="text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">{{ devstudio.name }}</h3>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">{{ devstudio.category }}</p>
            </div>
          </div>

          <p class="text-base leading-[1.68] text-[var(--ink-secondary)]">
            {{ devstudio.summary }}
          </p>

          <p class="font-mono text-xs text-[var(--ink-muted)]">
            {{ devstudio.stack.join(' · ') }}
          </p>

          <NuxtLink
            :to="`/apps/${devstudio.slug}`"
            class="inline-block text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 pt-1"
          >
            Inspect DevStudio
          </NuxtLink>
        </AnimationReveal>

        <AnimationReveal class="lg:col-span-7 order-1 lg:order-2" :delay="0.06">
          <NuxtLink :to="`/apps/${devstudio.slug}`" class="block group">
            <div class="aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden surface-frame bg-[#080a0f]">
              <img
                v-if="devstudio.screenshot"
                :src="useAssetUrl(devstudio.screenshot.src)"
                :alt="devstudio.screenshot.alt"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              >
            </div>
          </NuxtLink>
        </AnimationReveal>
      </div>

      <!-- Remaining first-party tools: restrained hairline index, no card grid -->
      <AnimationReveal class="pt-14">
        <p class="text-xs font-medium text-[var(--ink-muted)] mb-5">More first-party utilities in active development</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[var(--border-subtle)]">
          <NuxtLink
            v-for="app in otherApps"
            :key="app.slug"
            :to="`/apps/${app.slug}`"
            class="group py-4 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] px-2 -mx-2 transition-colors"
          >
            <div class="flex items-center gap-3.5 min-w-0">
              <img
                v-if="app.icon"
                :src="useAssetUrl(app.icon)"
                :alt="`${app.name} icon`"
                width="28"
                height="28"
                loading="lazy"
                class="w-7 h-7 rounded-md shrink-0"
              >
              <span
                v-else
                class="w-7 h-7 rounded-md shrink-0 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-muted)]"
                aria-hidden="true"
              >
                <Terminal class="w-3.5 h-3.5" />
              </span>
              <span class="text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors truncate">
                {{ app.name }}
              </span>
            </div>
            <span class="text-xs text-[var(--ink-muted)] shrink-0 hidden sm:inline">{{ app.category }}</span>
          </NuxtLink>
        </div>
      </AnimationReveal>
    </div>
  </section>
</template>
