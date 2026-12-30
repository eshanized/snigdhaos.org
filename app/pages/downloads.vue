<script setup lang="ts">
import { AlertTriangle, ArrowUpRight, ShieldCheck, Info } from 'lucide-vue-next'
import { formatShortDate } from '~/utils/gitlab'

useSiteSeo({
  title: 'Releases & Downloads',
  description:
    'Check accurate release availability for Snigdha OS Eclipse, Decentralize testing builds, and verified tool releases like DistroLab v1.0.0 directly from GitLab.',
  path: '/downloads',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Releases', path: '/downloads' },
  ],
})

const { releases, syncedAt } = useGitLabData()
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Releases', path: '/downloads' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Releases & verification"
        title="Honest release availability, verified from GitLab"
        :description="`This page never publishes fictional version numbers, placeholder ISO links, or unverified checksums. Dataset synced ${formatShortDate(syncedAt)}.`"
      />

      <!-- OS Edition Availability -->
      <section class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Eclipse -->
        <article class="rounded-2xl surface-card p-7 flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs text-[var(--ink-muted)]">x86_64 · Desktop</span>
              <UiStatusBadge status="in-development" label="No ISO published yet" />
            </div>
            <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              Snigdha OS Eclipse
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              There is currently <strong>no official published Eclipse ISO download</strong>. The <code class="font-mono text-xs text-[var(--ink-primary)]">2026.12.30</code> live capture reports maturity as <code class="font-mono text-xs text-[var(--ink-primary)]">experimental</code> with unresolved release gates (<code class="font-mono text-xs text-[var(--ink-primary)]">UQ-01</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">UQ-03</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">UQ-04</code>) and privileged installation disabled. Release-tag builds intentionally fail closed until <code class="font-mono text-xs text-[var(--ink-primary)]">snigdhaos-keyring</code> is published in <code class="font-mono text-xs text-[var(--ink-primary)]">[snigdhaos-core]</code>.
            </p>
            <div class="rounded-xl bg-[var(--status-dev-bg)] border border-[var(--status-dev)]/25 p-4 flex items-start gap-2.5 text-xs text-[var(--ink-secondary)]">
              <Info class="w-4 h-4 text-[var(--ink-brand)] shrink-0 mt-0.5" />
              <span>When the first official release passes signing and DistroLab verification gates, its checksums, signature, and direct GitLab release URL will appear here.</span>
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
            <a
              href="https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/releases"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>Check Eclipse releases on GitLab</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
          </div>
        </article>

        <!-- Decentralize -->
        <article class="rounded-2xl border border-[var(--status-warn)]/35 bg-[var(--bg-elevated)] p-7 flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs text-[var(--ink-muted)]">x86_64 · Privacy / Security</span>
              <UiStatusBadge status="rc" label="2026.11.29-rc2 (Testing RC)" />
            </div>
            <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              Snigdha OS Decentralize
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              The Decentralize repository documentation references release candidate <code class="font-mono text-xs text-[var(--ink-primary)]">2026.11.29-rc2</code> and a Docker testing image (<code class="font-mono text-xs text-[var(--ink-primary)]">eshanized/snigdhaos-decentralize</code>). <strong>This is a Release Candidate for testing, not a final stable release.</strong>
            </p>
            <div class="rounded-xl bg-[var(--status-warn-bg)] border border-[var(--status-warn)]/30 p-4 flex items-start gap-2.5 text-xs text-[var(--ink-secondary)]">
              <AlertTriangle class="w-4 h-4 text-[var(--status-warn)] shrink-0 mt-0.5" />
              <span>Do not rely on release candidates for high-risk operational anonymity. Inspect the production-readiness report and acceptance test logs directly in the repository before testing.</span>
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-4">
            <a
              href="https://gitlab.com/SnigdhaOS/distributions/decentralize/iso/-/releases"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--status-warn)] hover:underline underline-offset-4"
            >
              <span>Decentralize GitLab releases</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
            <a
              href="https://gitlab.com/SnigdhaOS/distributions/decentralize/docs"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--ink-brand)]"
            >
              <span>Release & threat-model docs</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
          </div>
        </article>
      </section>

      <!-- API-verified GitLab Releases -->
      <section class="mt-16 pt-12 border-t border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-2">
          Verified GitLab releases
        </h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-6">
          Tool and infrastructure releases returned directly by GitLab’s public Releases API.
        </p>

        <div v-if="releases.length > 0" class="space-y-4">
          <article
            v-for="rel in releases"
            :key="`${rel.projectPath}-${rel.tagName}`"
            class="rounded-2xl surface-card p-6 sm:p-7"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div class="flex items-center gap-3">
                <span class="font-mono text-sm font-semibold text-[var(--ink-brand)]">{{ rel.tagName }}</span>
                <span class="text-xs font-mono text-[var(--ink-muted)]">{{ rel.projectPath.replace('SnigdhaOS/', '') }}</span>
              </div>
              <UiStatusBadge :status="rel.upcoming ? 'rc' : 'stable'" compact />
            </div>
            <h3 class="text-lg font-semibold text-[var(--ink-primary)]">{{ rel.name }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[68ch]">{{ rel.description }}</p>
            <div class="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span class="font-mono text-[var(--ink-muted)]">Released {{ formatShortDate(rel.releasedAt) }}</span>
              <a
                :href="`${rel.projectUrl}/-/releases/${rel.tagName}`"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
              >
                <span>Open release notes on GitLab</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      <!-- Verification instructions -->
      <section class="mt-16 rounded-2xl surface-card p-7 sm:p-8">
        <div class="flex items-center gap-2.5 mb-4">
          <ShieldCheck class="w-5 h-5 text-[var(--ink-brand)]" />
          <h2 class="text-xl font-semibold text-[var(--ink-primary)]">How to verify any future official release</h2>
        </div>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[68ch] mb-5">
          Once official OS images are published with checksums and detached OpenPGP signatures, verify both the SHA-256 digest and the maintainer signature using the public key from <a href="https://gitlab.com/SnigdhaOS/system/keyring" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-brand)] underline underline-offset-4">SnigdhaOS/system/keyring</a>:
        </p>
        <pre class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed text-[var(--ink-primary)]"><code># 1. Verify SHA-256 checksum against the official checksum manifest
sha256sum -c &lt;release-image&gt;.sha256

# 2. Verify detached OpenPGP signature once official keys are published
gpg --verify &lt;release-image&gt;.sig &lt;release-image&gt;</code></pre>
      </section>
    </div>
  </div>
</template>
