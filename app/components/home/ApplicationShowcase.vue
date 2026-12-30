<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { APPS_CATALOG } from '~/data/catalog'

const featuredSlugs = ['atlas', 'devstudio', 'setup-assistant', 'updater', 'backup', 'rescue', 'hardware-tool', 'firewall', 'snigdha-files', 'firmware-center']
const featuredApps = APPS_CATALOG.filter(a => featuredSlugs.includes(a.slug))
const activeSlug = ref('atlas')
const activeApp = computed(() => featuredApps.find(a => a.slug === activeSlug.value) || featuredApps[0]!)
</script>

<template>
  <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
    <div class="site-container">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <AnimationReveal>
          <UiSectionHeader
            kicker="First-party applications"
            title="Focused native tools for real system work"
            description="Engineered primarily in Rust with Qt 6 / QML or Tauri frontends, isolating privileged actions behind Polkit. All listed utilities are currently in active development."
          />
        </AnimationReveal>
        <NuxtLink
          to="/apps"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 shrink-0"
        >
          <span>Full app catalogue</span>
          <ArrowRight class="w-4 h-4" aria-hidden="true" />
        </NuxtLink>
      </div>

      <AnimationReveal :delay="0.06">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-5 space-y-1.5" role="tablist" aria-label="Featured Snigdha OS applications">
            <button
              v-for="app in featuredApps"
              :key="app.slug"
              type="button"
              role="tab"
              :aria-selected="activeSlug === app.slug"
              class="w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer"
              :class="
                activeSlug === app.slug
                  ? 'bg-[var(--bg-surface)] border-[var(--border-brand)] text-[var(--ink-primary)]'
                  : 'border-transparent hover:bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              "
              @click="activeSlug = app.slug"
            >
              <div class="flex items-center gap-3 min-w-0">
                <img
                  v-if="app.icon"
                  :src="useAssetUrl(app.icon)"
                  :alt="`${app.name} icon`"
                  width="32"
                  height="32"
                  loading="lazy"
                  class="w-8 h-8 rounded-lg shrink-0"
                >
                <div class="min-w-0">
                  <p class="text-sm font-semibold truncate">{{ app.name }}</p>
                  <p class="text-xs text-[var(--ink-muted)] mt-0.5 truncate">{{ app.category }}</p>
                </div>
              </div>
              <span class="font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                {{ app.stack[0] }}
              </span>
            </button>
          </div>

          <div class="lg:col-span-7">
            <div class="h-full rounded-2xl surface-card overflow-hidden flex flex-col justify-between" role="tabpanel">
              <div v-if="activeApp.screenshot" class="border-b border-[var(--border-subtle)] bg-[#0a0f18]">
                <img
                  :src="useAssetUrl(activeApp.screenshot.src)"
                  :alt="activeApp.screenshot.alt"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top"
                >
              </div>

              <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span class="text-xs font-medium text-[var(--ink-brand)]">{{ activeApp.category }}</span>
                    <UiStatusBadge :status="activeApp.status" compact />
                  </div>

                  <div class="flex items-center gap-3.5">
                    <img
                      v-if="activeApp.icon"
                      :src="useAssetUrl(activeApp.icon)"
                      :alt="`${activeApp.name} icon`"
                      width="44"
                      height="44"
                      class="w-11 h-11 rounded-xl shrink-0"
                    >
                    <h3 class="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                      {{ activeApp.name }}
                    </h3>
                  </div>
                  <p class="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-[58ch]">
                    {{ activeApp.summary }}
                  </p>

                  <div class="mt-5 flex flex-wrap gap-2">
                    <span
                      v-for="tech in activeApp.stack"
                      :key="tech"
                      class="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
                    >
                      {{ tech }}
                    </span>
                  </div>

                  <ul class="mt-5 space-y-2">
                    <li
                      v-for="point in activeApp.highlights"
                      :key="point"
                      class="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" aria-hidden="true" />
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                </div>

                <div class="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                  <NuxtLink
                    :to="`/apps/${activeApp.slug}`"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
                  >
                    <span>App details</span>
                    <ArrowRight class="w-4 h-4" aria-hidden="true" />
                  </NuxtLink>
                  <a
                    :href="activeApp.repoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>{{ activeApp.repoPath.replace('SnigdhaOS/', '') }}</span>
                    <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimationReveal>
    </div>
  </section>
</template>
