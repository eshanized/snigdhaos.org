<script setup lang="ts">
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'
import { PROOF_LEDGER } from '~/data/catalog'
import { formatShortDate } from '~/utils/gitlab'

useSiteSeo({
  title: 'Downloads & Proof Ledger',
  description:
    'Check verified release availability for Snigdha OS Eclipse, Decentralize v2026.11.29-rc2, Snigdha OS WSL, and tool releases such as DistroLab v1.0.0.',
  path: '/downloads',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Downloads', path: '/downloads' },
  ],
})

const { releases, syncedAt } = useGitLabData()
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
  <div class="py-12 sm:py-16">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Downloads', path: '/downloads' }]" />

      <UiSectionHeader
        as="h1"
        kicker="downloads & verification"
        title="Verified release ledger."
        :description="`No placeholder ISO links, fictional version numbers, or unverified checksums. GitLab snapshot synced ${formatShortDate(syncedAt)}.`"
      />

      <!-- Complete audited proof ledger -->
      <section class="mt-10 border border-[var(--border-strong)] rounded-[8px] overflow-hidden bg-[var(--bg-surface)]">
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
            class="px-5 py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-start hover:bg-[var(--bg-subtle)]/50 transition-colors"
          >
            <div class="lg:col-span-2">
              <h2 class="text-[14.5px] font-medium text-[var(--ink-primary)]">{{ row.target }}</h2>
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
      </section>

      <!-- Decentralize RC2 OCI extraction block -->
      <section class="mt-12 border border-[var(--border-strong)] rounded-[8px] bg-[#0d1119] text-[#edf1f9] p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p class="font-mono text-xs text-[#e0b06e]">Decentralize v2026.11.29-rc2 (testing release candidate only)</p>
            <h2 class="font-display text-2xl mt-1 text-[#edf1f9]">Extract &amp; verify the published OCI image</h2>
          </div>
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[4px] border border-white/20 hover:border-[#72dad0] text-xs font-mono text-[#edf1f9] shrink-0 transition-colors cursor-pointer"
            @click="copyText('extract-rc2', 'docker pull eshanized/snigdhaos-decentralize:2026.11.29')"
          >
            <Check v-if="copiedId === 'extract-rc2'" class="w-3.5 h-3.5 text-[#72dad0]" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copiedId === 'extract-rc2' ? 'Copied' : 'Copy pull command' }}</span>
          </button>
        </div>
        <pre class="rounded-[6px] bg-[#090c12] border border-white/10 p-4 font-mono text-xs sm:text-[12.5px] overflow-x-auto leading-relaxed text-[#edf1f9]"><code>docker pull eshanized/snigdhaos-decentralize:2026.11.29
docker create --name snigdha-iso eshanized/snigdhaos-decentralize:2026.11.29
docker cp snigdha-iso:/iso/snigdhaos-decentralize.iso ./snigdhaos-decentralize.iso
docker cp snigdha-iso:/iso/SHA256SUMS ./SHA256SUMS
docker rm snigdha-iso
sha256sum -c SHA256SUMS
# Expected SHA-256: 563ef7c53454d47eb511c1adc0645bf3336dce50f04bf318e503aa9beabad3be</code></pre>
        <p class="text-xs text-[#a4b2c8]">
          Do not use release candidates for high-risk operational anonymity. Stable release remains blocked pending an independent accredited external security audit.
        </p>
      </section>

      <!-- API-verified GitLab Releases -->
      <section class="mt-14 pt-10 border-t border-[var(--border-subtle)]">
        <h2 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] mb-2">GitLab API-verified releases</h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-6">
          Published releases returned directly by GitLab’s public Releases API at build time.
        </p>

        <div v-if="releases.length > 0" class="border border-[var(--border-subtle)] rounded-[8px] divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <article
            v-for="rel in releases"
            :key="`${rel.projectPath}-${rel.tagName}`"
            class="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
          >
            <div class="lg:col-span-3 space-y-0.5">
              <p class="font-mono text-sm font-medium text-[var(--ink-focus)]">{{ rel.tagName }}</p>
              <p class="font-mono text-xs text-[var(--ink-muted)]">{{ formatShortDate(rel.releasedAt) }}</p>
            </div>
            <div class="lg:col-span-6 space-y-1">
              <h3 class="text-base font-medium text-[var(--ink-primary)]">{{ rel.name }}</h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ rel.description }}</p>
            </div>
            <div class="lg:col-span-3 lg:text-right">
              <a
                :href="`${rel.projectUrl}/-/releases/${rel.tagName}`"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
              >
                <span>Release notes</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      <!-- Verification instructions -->
      <section class="mt-14 pt-10 border-t border-[var(--border-subtle)] max-w-3xl space-y-4">
        <h2 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)]">Verify future signed OS releases</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Once official OS images ship with detached OpenPGP signatures and published keyring packages from <a href="https://gitlab.com/SnigdhaOS/system/keyring" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-brand)] underline underline-offset-4">SnigdhaOS/system/keyring</a>:
        </p>
        <pre class="rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed text-[var(--ink-primary)]"><code># 1. Verify SHA-256 checksum against the official manifest
sha256sum -c &lt;release-image&gt;.sha256

# 2. Verify detached OpenPGP signature
gpg --verify &lt;release-image&gt;.sig &lt;release-image&gt;</code></pre>
      </section>
    </div>
  </div>
</template>
