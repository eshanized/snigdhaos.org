<script setup lang="ts">
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'
import { PROOF_LEDGER } from '~/data/catalog'

const { syncedAt } = useGitLabData()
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
  <section class="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
    <div class="site-container">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <UiSectionHeader
          kicker="verification ledger"
          title="Every release gate, visible in plain sight."
          description="Inspired by Atlas and Security Center: no invented version numbers, no hidden blockers, and no silent fallbacks. Snapshot anchored to audited repository state."
        />
        <NuxtLink to="/downloads" class="btn-outline shrink-0 self-start lg:self-auto">
          Full downloads &amp; verification
        </NuxtLink>
      </div>

      <!-- Full-width hairline ledger table (desktop) + structured rows (mobile) -->
      <div class="border border-[var(--border-strong)] rounded-[8px] overflow-hidden bg-[var(--bg-surface)]">
        <div class="hidden lg:grid lg:grid-cols-12 gap-4 px-5 py-3 border-b border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[11.5px] text-[var(--ink-muted)]">
          <div class="col-span-2">target</div>
          <div class="col-span-2">status</div>
          <div class="col-span-3">verification evidence</div>
          <div class="col-span-3">open gate / blocker</div>
          <div class="col-span-2 text-right">source</div>
        </div>

        <div class="divide-y divide-[var(--border-subtle)]">
          <article
            v-for="row in PROOF_LEDGER"
            :key="row.id"
            class="px-5 py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-start hover:bg-[var(--bg-subtle)]/60 transition-colors"
          >
            <div class="lg:col-span-2">
              <h3 class="text-[14.5px] font-medium text-[var(--ink-primary)]">{{ row.target }}</h3>
              <p class="font-mono text-[11.5px] text-[var(--ink-muted)] mt-0.5 tabular-nums">{{ row.version }}</p>
            </div>

            <div class="lg:col-span-2">
              <UiStatusBadge :status="row.status" :label="row.statusLabel" compact />
            </div>

            <div class="lg:col-span-3 space-y-2 min-w-0">
              <p class="text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">{{ row.evidence }}</p>
              <button
                v-if="row.copySnippet"
                type="button"
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--focus)] font-mono text-[11px] text-[var(--ink-primary)] transition-colors cursor-pointer"
                @click="copyText(row.id, row.copySnippet)"
              >
                <Check v-if="copiedId === row.id" class="w-3 h-3 text-[var(--status-ok)]" />
                <Copy v-else class="w-3 h-3 text-[var(--ink-muted)]" />
                <span>{{ copiedId === row.id ? 'SHA-256 copied' : row.copyLabel }}</span>
              </button>
            </div>

            <div class="lg:col-span-3 min-w-0">
              <p class="text-[13px] leading-[1.55] text-[var(--ink-secondary)]">{{ row.blocker }}</p>
            </div>

            <div class="lg:col-span-2 lg:text-right min-w-0">
              <a
                :href="row.sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--ink-brand)] hover:underline underline-offset-4 break-all lg:break-normal"
              >
                <span>{{ row.sourceLabel }}</span>
                <ArrowUpRight class="w-3 h-3 shrink-0" />
              </a>
            </div>
          </article>
        </div>

        <div class="px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11.5px] text-[var(--ink-muted)]">
          <span>Source audit: AUDIT-2026-12-26.md + installer/calamares/README.md (2026-12-30)</span>
          <span>GitLab snapshot: {{ syncedAt.slice(0, 10) }}</span>
        </div>
      </div>

      <!-- Honest OCI extraction command for Decentralize RC2 -->
      <div class="mt-6 border border-[var(--border-subtle)] rounded-[6px] bg-[#0d1119] text-[#edf1f9] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-[#72dad0] mb-1">verify Decentralize v2026.11.29-rc2 container image (RC only)</p>
          <code class="font-mono text-xs sm:text-[13px] text-[#edf1f9] break-all">
            docker pull eshanized/snigdhaos-decentralize:2026.11.29
          </code>
        </div>
        <button
          type="button"
          class="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[4px] border border-white/20 hover:border-[#72dad0] text-xs font-mono text-[#edf1f9] shrink-0 transition-colors cursor-pointer"
          @click="copyText('docker-rc2', 'docker pull eshanized/snigdhaos-decentralize:2026.11.29')"
        >
          <Check v-if="copiedId === 'docker-rc2'" class="w-3.5 h-3.5 text-[#72dad0]" />
          <Copy v-else class="w-3.5 h-3.5" />
          <span>{{ copiedId === 'docker-rc2' ? 'Copied' : 'Copy command' }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
