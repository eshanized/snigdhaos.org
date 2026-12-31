<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { APPS_CATALOG } from '~/data/catalog'

const featuredSlugs = ['atlas', 'setup-assistant', 'updater', 'hardware-tool', 'rescue', 'backup', 'firewall', 'devstudio']
const featuredApps = computed(() =>
  featuredSlugs
    .map(slug => APPS_CATALOG.find(a => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a && a.screenshot)),
)

const activeSlug = ref(featuredApps.value[0]?.slug ?? 'atlas')
const activeApp = computed(() => featuredApps.value.find(a => a.slug === activeSlug.value) ?? featuredApps.value[0]!)
</script>

<template>
  <section class="py-24 sm:py-32 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
    <div class="site-container">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <UiSectionHeader
          title="Thirteen native tools, one focused job each"
          description="Rust domain engines paired with Qt 6 / QML or Tauri interfaces — built to keep maintenance, hardware checks, updates, and recovery explicit."
        />
        <NuxtLink to="/apps" class="btn-outline shrink-0 self-start lg:self-auto">
          <span>All 13 apps</span>
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>
      </div>

      <!-- Horizontal scrollable pill bar -->
      <div
        class="flex flex-wrap items-center gap-2 mb-10"
        role="tablist"
        aria-label="Featured Snigdha OS applications"
      >
        <button
          v-for="app in featuredApps"
          :key="app.slug"
          type="button"
          role="tab"
          :aria-selected="activeSlug === app.slug"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13.5px] border transition-colors cursor-pointer"
          :class="
            activeSlug === app.slug
              ? 'bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] border-[var(--accent-btn)] font-medium'
              : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
          "
          @click="activeSlug = app.slug"
        >
          <img
            v-if="app.icon"
            :src="useAssetUrl(app.icon)"
            :alt="''"
            width="18"
            height="18"
            loading="lazy"
            class="w-4 h-4 rounded-sm shrink-0"
          >
          <span>{{ app.name }}</span>
        </button>
      </div>

      <!-- Clean airy preview panel -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-8">
          <div class="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden surface-frame bg-[#0b0d11]">
            <img
              v-for="app in featuredApps"
              :key="app.slug"
              :src="useAssetUrl(app.screenshot!.src)"
              :alt="app.screenshot!.alt"
              width="1280"
              height="800"
              :loading="app.slug === featuredApps[0]?.slug ? 'eager' : 'lazy'"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-300"
              :class="activeSlug === app.slug ? 'opacity-100' : 'opacity-0 pointer-events-none'"
            >
          </div>
        </div>

        <div class="lg:col-span-4 space-y-5">
          <div class="flex items-center gap-3">
            <img
              v-if="activeApp.icon"
              :src="useAssetUrl(activeApp.icon)"
              :alt="`${activeApp.name} icon`"
              width="40"
              height="40"
              loading="lazy"
              class="w-10 h-10 rounded-xl shrink-0"
            >
            <div>
              <h3 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.025em]">
                {{ activeApp.name }}
              </h3>
              <p class="text-[13px] text-[var(--ink-muted)]">{{ activeApp.category }}</p>
            </div>
          </div>

          <p class="text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
            {{ activeApp.summary }}
          </p>

          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tech in activeApp.stack"
              :key="tech"
              class="px-3 py-1 rounded-full bg-[var(--bg-elevated)] text-[12px] font-mono text-[var(--ink-secondary)]"
            >
              {{ tech }}
            </span>
          </div>

          <ul class="space-y-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] pt-2 border-t border-[var(--border-subtle)]">
            <li v-for="point in activeApp.highlights.slice(0, 2)" :key="point" class="flex items-baseline gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 translate-y-[-1px]" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>

          <div class="pt-2 flex flex-wrap items-center gap-3">
            <NuxtLink :to="`/apps/${activeApp.slug}`" class="btn-primary">
              <span>Inspect {{ activeApp.name }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
            <a
              :href="activeApp.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-quiet"
            >
              <span>GitLab</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
