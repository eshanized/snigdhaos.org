<script setup lang="ts">
import { ArrowUpRight, Check, Copy, Download } from 'lucide-vue-next'
import { EDITIONS, PROOF_LEDGER } from '~/data/catalog'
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
const downloadableEditions = computed(() => EDITIONS.filter(e => Boolean(e.downloadUrl)))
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
        title="Downloads & verified release ledger"
        :description="`Direct GitLab release ISO downloads alongside audited maturity gates and checksums. GitLab snapshot synced ${formatShortDate(syncedAt)}.`"
      />

      <!-- Direct ISO download cards -->
      <section class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Direct ISO downloads">
        <article
          v-for="edition in downloadableEditions"
          :key="edition.slug"
          class="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 flex flex-col justify-between gap-6"
          style="box-shadow: var(--shadow-card);"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <UiStatusBadge :status="edition.status" :label="edition.versionLabel" compact />
              <span class="font-mono text-xs text-[var(--ink-muted)] tabular-nums">{{ edition.downloadSize }} · x86_64</span>
            </div>
            <h2 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.025em]">
              {{ edition.name }}
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ edition.tagline }}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <a
              :href="edition.downloadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              <Download class="w-4 h-4" />
              <span>{{ edition.downloadLabel }}</span>
            </a>
            <NuxtLink :to="`/editions/${edition.slug}`" class="btn-outline">
              Details
            </NuxtLink>
          </div>
        </article>
      </section>

      <!-- Snigdha OS WSL v1.0.0 direct downloads -->
      <section class="mt-6 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-1.5 max-w-3xl">
          <p class="font-mono text-xs text-[var(--ink-brand)]">Snigdha OS WSL v1.0.0 · x86_64 · WSL 2.4.4+</p>
          <h2 class="text-base sm:text-lg font-medium text-[var(--ink-primary)]">Signed base &amp; developer rootfs archives</h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Both <code class="font-mono text-[var(--ink-primary)]">wsl-base</code> (241 MiB, 140 packages) and <code class="font-mono text-[var(--ink-primary)]">wsl-developer</code> (626 MiB, 197 packages with Zsh, GCC/Clang, CMake/Ninja, Python, Node.js) ship with <code class="font-mono text-[var(--ink-primary)]">SHA256SUMS</code>, SPDX 2.3 SBOM, SLSA v1.0 provenance, and detached <code class="font-mono text-[var(--ink-primary)]">.asc</code> signatures. Windows WSL 2 runtime smoke testing has not yet been run.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="https://gitlab.com/api/v4/projects/89634539/packages/generic/snigdhaos-wsl/1.0.0/snigdhaos-wsl-1.0.0-x86_64.wsl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            <Download class="w-4 h-4" />
            <span>wsl-base (241 MiB)</span>
          </a>
          <a
            href="https://gitlab.com/api/v4/projects/89634539/packages/generic/snigdhaos-wsl-developer/1.0.0/snigdhaos-wsl-1.0.0-x86_64.wsl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline"
          >
            <Download class="w-4 h-4" />
            <span>wsl-developer (626 MiB)</span>
          </a>
        </div>
      </section>

      <!-- Live session login & credentials note -->
      <section class="mt-8 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-1.5 max-w-3xl">
          <p class="font-mono text-xs text-[var(--ink-brand)]">Eclipse v2026.12.31 · Live session login</p>
          <h2 class="text-base sm:text-lg font-medium text-[var(--ink-primary)]">No password is set for the live user</h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            The live ISO automatically logs into KDE Plasma 6 Wayland as <code class="font-mono text-[var(--ink-primary)]">live</code> (<code class="font-mono text-[var(--ink-primary)]">/bin/zsh</code>). The account is locked for TTY/SSH password login, while <code class="font-mono text-[var(--ink-primary)]">sudo</code> and 1-click Calamares launch are passwordless.
          </p>
        </div>
        <div class="rounded-[12px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 font-mono text-xs text-[var(--ink-primary)] shrink-0">
          <span class="text-[var(--ink-muted)]"># Set a live password if needed</span><br>
          <code>sudo passwd live</code>
        </div>
      </section>

      <!-- Complete audited proof ledger -->
      <section class="mt-10 border border-[var(--border-subtle)] rounded-[24px] overflow-hidden bg-[var(--bg-surface)]">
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
              <div class="flex flex-wrap items-center gap-2">
                <a
                  v-if="row.downloadUrl"
                  :href="row.downloadUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-btn)] text-[var(--accent-btn-ink)] hover:bg-[var(--accent-btn-hover)] text-[11.5px] font-medium transition-colors"
                >
                  <Download class="w-3 h-3" />
                  <span>{{ row.downloadLabel || 'Download ISO' }}</span>
                </a>
                <button
                  v-if="row.copySnippet"
                  type="button"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] font-mono text-[11px] text-[var(--ink-primary)] transition-colors cursor-pointer"
                  @click="copyText(row.id, row.copySnippet)"
                >
                  <Check v-if="copiedId === row.id" class="w-3 h-3 text-[var(--status-ok)]" />
                  <Copy v-else class="w-3 h-3 text-[var(--ink-muted)]" />
                  <span>{{ copiedId === row.id ? 'SHA-256 copied' : row.copyLabel }}</span>
                </button>
              </div>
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
      <section class="mt-12 border border-[var(--border-strong)] rounded-[24px] bg-[#121317] text-[#f4f6fb] p-6 sm:p-8 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p class="font-mono text-xs text-[#e0b06e]">Decentralize v2026.11.29-rc2 (testing release candidate only)</p>
            <h2 class="font-display text-2xl mt-1 text-[#edf1f9]">Extract &amp; verify the published OCI image</h2>
          </div>
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full border border-white/20 hover:border-white text-xs font-mono text-[#f4f6fb] shrink-0 transition-colors cursor-pointer"
            @click="copyText('extract-rc2', 'docker pull eshanized/snigdhaos-decentralize:2026.11.29')"
          >
            <Check v-if="copiedId === 'extract-rc2'" class="w-3.5 h-3.5 text-[#72dad0]" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copiedId === 'extract-rc2' ? 'Copied' : 'Copy pull command' }}</span>
          </button>
        </div>
        <pre class="rounded-[16px] bg-[#0b0d11] border border-white/10 p-4 font-mono text-xs sm:text-[12.5px] overflow-x-auto leading-relaxed text-[#f4f6fb]"><code>docker pull eshanized/snigdhaos-decentralize:2026.11.29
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

        <div v-if="releases.length > 0" class="border border-[var(--border-subtle)] rounded-[24px] divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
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
        <h2 class="font-display text-2xl sm:text-3xl text-[var(--ink-primary)]">Verify signed OS releases</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Snigdha OS Eclipse <code class="font-mono text-[var(--ink-primary)]">v2026.12.31</code> ships with <code class="font-mono text-[var(--ink-primary)]">SHA256SUMS</code>, an <code class="font-mono text-[var(--ink-primary)]">SPDX-2.3</code> SBOM, provenance JSON, and detached OpenPGP <code class="font-mono text-[var(--ink-primary)]">.sig</code> signatures from key <code class="font-mono text-[var(--ink-primary)]">BA39D63A09B636C3A0F389EC7B3677223C9A37AB</code> (<a href="https://gitlab.com/SnigdhaOS/system/keyring" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-brand)] underline underline-offset-4">SnigdhaOS/system/keyring</a>):
        </p>
        <pre class="rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed text-[var(--ink-primary)]"><code># 1. Verify SHA-256 checksum against the official manifest
sha256sum -c SHA256SUMS
# Expected: 1a4feb3649afbbf49e7a6a1d41b71a30f48f69e56db7b17f1863725ed1549623

# 2. Verify detached OpenPGP signatures
gpg --verify SHA256SUMS.sig SHA256SUMS
gpg --verify snigdhaos-eclipse-2026.12.31-x86_64.iso.sig snigdhaos-eclipse-2026.12.31-x86_64.iso</code></pre>
      </section>
    </div>
  </div>
</template>
