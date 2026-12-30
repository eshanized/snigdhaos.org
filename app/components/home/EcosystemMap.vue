<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { ECOSYSTEM_LAYERS, OFFICIAL_CONTACTS } from '~/data/catalog'

const activeLayerId = ref(ECOSYSTEM_LAYERS[1]!.id)
const activeLayer = computed(() =>
  ECOSYSTEM_LAYERS.find(l => l.id === activeLayerId.value) ?? ECOSYSTEM_LAYERS[0]!,
)
</script>

<template>
  <section class="py-16 sm:py-24 bg-[var(--bg-band)]">
    <div class="site-container">
      <div class="mb-10">
        <UiSectionHeader
          kicker="system topology"
          title="From shared standards to three runtime targets."
          description="Select any layer of the Snigdha OS stack to trace how governance, package authority, and automated testing feed Eclipse, Decentralize, WSL, and experimental projects."
        />
      </div>

      <!-- Horizontal layered selector + detail deck -->
      <div class="border border-[var(--border-strong)] rounded-[8px] overflow-hidden bg-[var(--bg-surface)]">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          role="tablist"
          aria-label="Snigdha OS architecture layers"
        >
          <button
            v-for="layer in ECOSYSTEM_LAYERS"
            :key="layer.id"
            type="button"
            role="tab"
            :aria-selected="activeLayerId === layer.id"
            class="text-left px-4 py-3.5 transition-colors cursor-pointer relative"
            :class="
              activeLayerId === layer.id
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
            "
            @click="activeLayerId = layer.id"
          >
            <span
              v-if="activeLayerId === layer.id"
              class="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--focus)]"
              aria-hidden="true"
            />
            <span class="block text-[13px] font-medium leading-snug">{{ layer.label }}</span>
            <span class="block font-mono text-[11px] text-[var(--ink-muted)] mt-1">
              {{ layer.nodes.length }} components
            </span>
          </button>
        </div>

        <div class="p-6 sm:p-8">
          <p class="text-sm text-[var(--ink-secondary)] max-w-[70ch] mb-6">
            {{ activeLayer.role }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <template v-for="node in activeLayer.nodes" :key="node.name">
              <NuxtLink
                v-if="node.url.startsWith('/')"
                :to="node.url"
                class="group border border-[var(--border-subtle)] hover:border-[var(--focus)] rounded-[6px] p-4 bg-[var(--bg-canvas)] transition-colors flex flex-col justify-between gap-2"
              >
                <span class="font-mono text-[13px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-focus)] transition-colors">
                  {{ node.name }}
                </span>
                <span class="text-xs leading-relaxed text-[var(--ink-secondary)]">{{ node.detail }}</span>
              </NuxtLink>
              <a
                v-else
                :href="node.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group border border-[var(--border-subtle)] hover:border-[var(--focus)] rounded-[6px] p-4 bg-[var(--bg-canvas)] transition-colors flex flex-col justify-between gap-2"
              >
                <div class="flex items-start justify-between gap-2">
                  <span class="font-mono text-[13px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-focus)] transition-colors">
                    {{ node.name }}
                  </span>
                  <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink-focus)] shrink-0" />
                </div>
                <span class="text-xs leading-relaxed text-[var(--ink-secondary)]">{{ node.detail }}</span>
              </a>
            </template>
          </div>
        </div>
      </div>

      <!-- Calm closing strip -->
      <div class="mt-14 pt-10 border-t border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="max-w-xl">
          <h2 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.02em]">
            Inspect the source. Verify every claim.
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Every package recipe, standard, screenshot, and release gate is maintained publicly on GitLab under the MIT license where applicable.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <a
            :href="OFFICIAL_CONTACTS.gitlabOrg"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            <span>Open GitLab</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          <NuxtLink to="/projects" class="btn-outline">Explore repositories</NuxtLink>
          <NuxtLink to="/docs" class="btn-quiet">Documentation</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
