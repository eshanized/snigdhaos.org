<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { formatShortDate } from '~/utils/gitlab'

useSiteSeo({
  title: 'Downloads & Releases',
  description:
    'Check accurate release availability for Snigdha OS Eclipse, Decentralize testing builds, and verified tool releases like DistroLab v1.0.0 directly from GitLab.',
  path: '/downloads',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Downloads', path: '/downloads' },
  ],
})

const { releases, syncedAt } = useGitLabData()
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Downloads', path: '/downloads' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Downloads & verification"
        title="Verified release status."
        :description="`No placeholder ISO links, fictional versions, or unverified checksums. Metadata synced ${formatShortDate(syncedAt)} from public GitLab releases.`"
      />

      <!-- OS Edition Availability — open hairline rows -->
      <section class="mt-14 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
        <article class="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-4 space-y-2">
            <UiStatusBadge status="in-development" label="No ISO published yet" />
            <h2 class="font-display text-3xl text-[var(--ink-primary)] pt-1">Snigdha OS Eclipse</h2>
            <p class="font-mono text-xs text-[var(--ink-muted)]">x86_64 · KDE Plasma 6</p>
          </div>
          <div class="lg:col-span-8 space-y-4">
            <p class="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-[66ch]">
              There is currently <strong class="text-[var(--ink-primary)]">no official published Eclipse ISO download</strong>. The <code class="font-mono text-xs text-[var(--ink-primary)]">2026.12.30</code> live capture reports maturity as <code class="font-mono text-xs text-[var(--ink-primary)]">experimental</code> with unresolved release gates (<code class="font-mono text-xs text-[var(--ink-primary)]">UQ-01</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">UQ-03</code>, <code class="font-mono text-xs text-[var(--ink-primary)]">UQ-04</code>) and privileged installation disabled. Release-tag builds intentionally fail closed until <code class="font-mono text-xs text-[var(--ink-primary)]">snigdhaos-keyring</code> is published in <code class="font-mono text-xs text-[var(--ink-primary)]">[snigdhaos-core]</code>.
            </p>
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

        <article class="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-4 space-y-2">
            <UiStatusBadge status="rc" label="2026.11.29-rc2 (Testing RC)" />
            <h2 class="font-display text-3xl text-[var(--ink-primary)] pt-1">Snigdha OS Decentralize</h2>
            <p class="font-mono text-xs text-[var(--ink-muted)]">x86_64 · Sway · Amnesic live</p>
          </div>
          <div class="lg:col-span-8 space-y-4">
            <p class="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-[66ch]">
              The Decentralize repository documentation references release candidate <code class="font-mono text-xs text-[var(--ink-primary)]">2026.11.29-rc2</code> and a Docker testing image (<code class="font-mono text-xs text-[var(--ink-primary)]">eshanized/snigdhaos-decentralize</code>). <strong class="text-[var(--ink-primary)]">This is a release candidate for testing, not a final stable release.</strong> Do not rely on release candidates for high-risk operational anonymity.
            </p>
            <div class="flex flex-wrap gap-6">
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
                <span>Release &amp; threat-model docs</span>
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </div>
          </div>
        </article>
      </section>

      <!-- API-verified GitLab Releases -->
      <section class="mt-16 pt-4">
        <h2 class="font-display text-3xl sm:text-4xl text-[var(--ink-primary)] mb-2">Verified tool releases</h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-8">
          Published releases returned directly by GitLab’s public Releases API.
        </p>

        <div v-if="releases.length > 0" class="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <article
            v-for="rel in releases"
            :key="`${rel.projectPath}-${rel.tagName}`"
            class="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
          >
            <div class="lg:col-span-3 space-y-1">
              <p class="font-mono text-sm font-medium text-[var(--ink-brand)]">{{ rel.tagName }}</p>
              <p class="font-mono text-xs text-[var(--ink-muted)]">{{ formatShortDate(rel.releasedAt) }}</p>
            </div>
            <div class="lg:col-span-6 space-y-1.5">
              <h3 class="text-lg font-medium text-[var(--ink-primary)]">{{ rel.name }}</h3>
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
      <section class="mt-16 pt-12 border-t border-[var(--border-subtle)] max-w-3xl space-y-4">
        <h2 class="font-display text-3xl text-[var(--ink-primary)]">Verify future official images</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Once official OS images are published with checksums and detached OpenPGP signatures, verify both the SHA-256 digest and signature using the public key from <a href="https://gitlab.com/SnigdhaOS/system/keyring" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-brand)] underline underline-offset-4">SnigdhaOS/system/keyring</a>:
        </p>
        <pre class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-5 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed text-[var(--ink-primary)]"><code># 1. Verify SHA-256 checksum against the official checksum manifest
sha256sum -c &lt;release-image&gt;.sha256

# 2. Verify detached OpenPGP signature once official keys are published
gpg --verify &lt;release-image&gt;.sig &lt;release-image&gt;</code></pre>
      </section>
    </div>
  </div>
</template>
