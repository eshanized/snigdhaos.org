<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { APPS_CATALOG, APP_BOUNDARIES } from '~/data/catalog'

const activeSlug = ref(APPS_CATALOG[0]!.slug)
const activeApp = computed(() => APPS_CATALOG.find(a => a.slug === activeSlug.value) ?? APPS_CATALOG[0]!)
</script>

<template>
  <section class="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <div class="site-container">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <UiSectionHeader
          kicker="apps/system-tools"
          title="Thirteen native tools, each with a strict boundary."
          description="Built predominantly with Rust domain engines bridged to Qt 6 / QML (CXX) or Tauri. Inspect live captures and see where one tool stops so another stays focused."
        />
        <NuxtLink to="/apps" class="btn-outline shrink-0 self-start lg:self-auto">
          Browse all 13 apps
        </NuxtLink>
      </div>

      <!-- Asymmetric Workbench Frame -->
      <div class="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-strong)] rounded-[8px] overflow-hidden bg-[var(--bg-surface)]">
        <!-- Left rail: app switcher -->
        <div
          class="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-band)] max-h-[460px] lg:max-h-[580px] overflow-y-auto divide-y divide-[var(--border-subtle)]"
          role="tablist"
          aria-label="Snigdha OS native applications"
        >
          <button
            v-for="app in APPS_CATALOG"
            :key="app.slug"
            type="button"
            role="tab"
            :aria-selected="activeSlug === app.slug"
            class="w-full text-left px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer relative"
            :class="
              activeSlug === app.slug
                ? 'bg-[var(--focus-soft)]'
                : 'hover:bg-[var(--bg-subtle)]'
            "
            @click="activeSlug = app.slug"
          >
            <span
              v-if="activeSlug === app.slug"
              class="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--focus)]"
              aria-hidden="true"
            />
            <img
              v-if="app.icon"
              :src="useAssetUrl(app.icon)"
              :alt="`${app.name} icon`"
              width="28"
              height="28"
              loading="lazy"
              class="w-7 h-7 rounded-[4px] shrink-0"
            >
            <div v-else class="w-7 h-7 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] flex items-center justify-center font-mono text-[10px] text-[var(--ink-muted)] shrink-0">
              CLI
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[13.5px] font-medium text-[var(--ink-primary)] truncate">{{ app.name }}</p>
              <p class="text-[11.5px] text-[var(--ink-muted)] truncate">{{ app.category }}</p>
            </div>
            <span class="font-mono text-[10.5px] text-[var(--ink-muted)] hidden sm:inline">
              {{ app.stack[0] }}
            </span>
          </button>
        </div>

        <!-- Right pane: live app detail & screenshot -->
        <div class="lg:col-span-8 flex flex-col justify-between">
          <div>
            <!-- Live screenshot or terminal placeholder for CLI-only tool -->
            <div v-if="activeApp.screenshot" class="aspect-[16/10] w-full bg-[#080b10] border-b border-[var(--border-subtle)] overflow-hidden">
              <img
                :src="useAssetUrl(activeApp.screenshot.src)"
                :alt="activeApp.screenshot.alt"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-left-top"
              >
            </div>
            <div v-else class="aspect-[16/7] w-full bg-[#0d1119] border-b border-[var(--border-subtle)] p-6 sm:p-8 flex flex-col justify-between font-mono">
              <span class="text-xs text-[#72dad0]">snigdhaos-sysrep — headless diagnostic utility</span>
              <div class="space-y-1.5 text-xs sm:text-sm text-[#edf1f9]/85">
                <p><span class="text-[#72dad0]">$</span> snigdhaos-sysrep --collect --sanitize</p>
                <p class="text-[#9fb0c8]">No graphical window required. Integrated with Welcome → System Diagnostics.</p>
              </div>
              <span class="text-[11px] text-[#76859f]">{{ activeApp.repoPath }}</span>
            </div>

            <div class="p-6 sm:p-8 space-y-5">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3">
                    <h3 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.02em]">
                      {{ activeApp.name }}
                    </h3>
                    <UiStatusBadge :status="activeApp.status" compact />
                  </div>
                  <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[64ch]">
                    {{ activeApp.summary }}
                  </p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in activeApp.stack"
                    :key="tech"
                    class="px-2 py-0.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <ul class="space-y-1.5 text-sm text-[var(--ink-secondary)] border-t border-[var(--border-subtle)] pt-4">
                <li v-for="point in activeApp.highlights" :key="point" class="flex items-baseline gap-2.5">
                  <span class="w-1 h-1 rounded-full bg-[var(--focus)] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>

              <p v-if="activeApp.screenshot" class="font-mono text-[11px] text-[var(--ink-muted)]">
                {{ activeApp.screenshot.caption }}
              </p>
            </div>
          </div>

          <div class="px-6 sm:px-8 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-band)]/60 flex flex-wrap items-center justify-between gap-4">
            <NuxtLink
              :to="`/apps/${activeApp.slug}`"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>Inspect {{ activeApp.name }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </NuxtLink>
            <a
              :href="activeApp.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <span>{{ activeApp.repoPath }}</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Deliberate ownership boundaries strip -->
      <div class="mt-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-[6px] bg-[var(--bg-surface)]">
        <div v-for="b in APP_BOUNDARIES" :key="b.pair" class="p-5 space-y-2.5">
          <p class="font-mono text-xs text-[var(--ink-focus)]">
            {{ b.leftName }} ≠ {{ b.rightName }}
          </p>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            <strong class="text-[var(--ink-primary)]">{{ b.leftName }}:</strong> {{ b.leftOwns }}
          </p>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            <strong class="text-[var(--ink-primary)]">{{ b.rightName }}:</strong> {{ b.rightOwns }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
