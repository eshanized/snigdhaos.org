<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Check, Copy, Download } from 'lucide-vue-next'
import { PROOF_LEDGER } from '~/data/catalog'

const primaryTargets = computed(() =>
  PROOF_LEDGER.filter(r => ['eclipse', 'decentralize', 'wsl'].includes(r.id)),
)

const copiedId = ref<string | null>(null)
let resetTimer: ReturnType<typeof setTimeout> | null = null

async function copyText(id: string, value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copiedId.value = id
    if (resetTimer) clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      copiedId.value = null
    }, 2000)
  } catch {
    copiedId.value = null
  }
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <section class="py-24 sm:py-32 ambient-band border-t border-[var(--border-subtle)]">
    <div class="site-container">
      <UiSectionHeader
        align="center"
        title="Release status, in plain sight"
        description="No invented version numbers and no hidden blockers. Every target reports its verified evidence and open release gate directly."
      />

      <div class="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        <article
          v-for="row in primaryTargets"
          :key="row.id"
          class="rounded-[24px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-7 sm:p-8 flex flex-col justify-between gap-6"
          style="box-shadow: var(--shadow-card);"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
              <UiStatusBadge :status="row.status" :label="row.statusLabel" compact />
              <span class="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">{{ row.version }}</span>
            </div>

            <h3 class="font-display text-2xl text-[var(--ink-primary)] tracking-[-0.025em]">
              {{ row.target }}
            </h3>

            <p class="text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {{ row.evidence }}
            </p>

            <div class="pt-4 border-t border-[var(--border-subtle)]">
              <p class="text-[12.5px] font-medium text-[var(--ink-primary)] mb-1">Open gate</p>
              <p class="text-[13px] leading-[1.6] text-[var(--ink-muted)]">
                {{ row.blocker }}
              </p>
            </div>
          </div>

          <div class="space-y-2.5 pt-2">
            <a
              v-if="row.downloadUrl"
              :href="row.downloadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full btn-primary h-10 text-[13.5px]"
            >
              <Download class="w-4 h-4" />
              <span>{{ row.downloadLabel || 'Download ISO' }}</span>
            </a>

            <button
              v-if="row.copySnippet"
              type="button"
              class="w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--ink-primary)] font-mono text-[12px] text-[var(--ink-primary)] transition-colors cursor-pointer"
              @click="copyText(row.id, row.copySnippet)"
            >
              <Check v-if="copiedId === row.id" class="w-3.5 h-3.5 text-[var(--status-ok)]" />
              <Copy v-else class="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <span>{{ copiedId === row.id ? 'SHA-256 copied' : row.copyLabel }}</span>
            </button>

            <a
              :href="row.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full text-[13.5px] font-medium text-[var(--ink-brand)] hover:bg-[var(--accent-soft)] transition-colors"
            >
              <span>{{ row.sourceLabel }}</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <NuxtLink to="/downloads" class="btn-primary">
          <span>Downloads &amp; verification</span>
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>
        <button
          type="button"
          class="btn-outline font-mono text-[12.5px]"
          @click="copyText('docker-rc2', 'docker pull eshanized/snigdhaos-decentralize:2026.11.29')"
        >
          <Check v-if="copiedId === 'docker-rc2'" class="w-3.5 h-3.5 text-[var(--status-ok)]" />
          <Copy v-else class="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>{{ copiedId === 'docker-rc2' ? 'Command copied' : 'docker pull eshanized/snigdhaos-decentralize:2026.11.29' }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
