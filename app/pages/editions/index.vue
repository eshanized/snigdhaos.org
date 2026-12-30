<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { EDITIONS } from '~/data/catalog'

useSiteSeo({
  title: 'Editions',
  description:
    'Compare Snigdha OS Eclipse (general-purpose KDE Plasma 6 Arch Linux desktop) and Snigdha OS Decentralize (privacy-first, amnesic Sway security edition).',
  path: '/editions',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Editions', path: '/editions' },
  ],
})

const comparisonRows = [
  { label: 'Primary purpose', eclipse: 'Everyday desktop & development', decentralize: 'Privacy, amnesia & security testing' },
  { label: 'Desktop environment', eclipse: 'KDE Plasma 6 (Wayland)', decentralize: 'Sway (Wayland)' },
  { label: 'Boot & verification', eclipse: 'UEFI-only GRUB', decentralize: 'UEFI Secure Boot + systemd-boot (UKI) + dm-verity' },
  { label: 'Initramfs', eclipse: 'mkinitcpio (live) / Dracut (installed)', decentralize: 'Dracut + systemd-stub' },
  { label: 'Installation model', eclipse: 'Calamares 3.4.3 (Btrfs, ext4, LUKS2)', decentralize: 'Live RAM-only medium + optional LUKS2 persistence' },
  { label: 'Networking policy', eclipse: 'Standard desktop networking', decentralize: 'NetGuard fail-closed Tor enforcement (nftables)' },
  { label: 'Current status', eclipse: 'In development (no ISO released yet)', decentralize: '2026.11.29-rc2 Release Candidate' },
]
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Editions', path: '/editions' }]" />

      <UiSectionHeader
        as="h1"
        kicker="Editions"
        title="Specialized editions built for distinct goals"
        description="Eclipse and Decentralize share the Arch Linux baseline and Snigdha OS engineering standards, but they are intentionally not interchangeable."
      />

      <div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article
          v-for="edition in EDITIONS"
          :key="edition.slug"
          class="rounded-2xl surface-card p-7 sm:p-8 flex flex-col justify-between hover:border-[var(--border-brand)] transition-colors"
        >
          <div>
            <div class="flex items-center justify-between gap-3 mb-5">
              <span class="font-mono text-xs text-[var(--ink-muted)]">{{ edition.architecture }}</span>
              <UiStatusBadge :status="edition.status" :label="edition.versionLabel" compact />
            </div>
            <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">{{ edition.name }}</h2>
            <p class="mt-2 text-sm font-medium text-[var(--ink-brand)]">{{ edition.tagline }}</p>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">{{ edition.summary }}</p>

            <p class="mt-5 text-xs leading-relaxed text-[var(--ink-muted)] bg-[var(--bg-subtle)] rounded-lg p-3 border border-[var(--border-subtle)]">
              {{ edition.statusNote }}
            </p>
          </div>

          <div class="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <NuxtLink
              :to="`/editions/${edition.slug}`"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
            >
              <span>Explore {{ edition.name.replace('Snigdha OS ', '') }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Comparison table -->
      <section class="mt-16">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">Side-by-side comparison</h2>
        <div class="rounded-2xl surface-card overflow-x-auto">
          <table class="w-full min-w-[640px] text-sm">
            <thead class="bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
              <tr>
                <th class="text-left px-6 py-4 font-semibold text-[var(--ink-primary)] w-1/4">Dimension</th>
                <th class="text-left px-6 py-4 font-semibold text-[var(--ink-primary)] w-[37.5%]">Eclipse</th>
                <th class="text-left px-6 py-4 font-semibold text-[var(--ink-primary)] w-[37.5%]">Decentralize</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              <tr v-for="row in comparisonRows" :key="row.label">
                <td class="px-6 py-4 font-medium text-[var(--ink-muted)]">{{ row.label }}</td>
                <td class="px-6 py-4 text-[var(--ink-primary)]">{{ row.eclipse }}</td>
                <td class="px-6 py-4 text-[var(--ink-primary)]">{{ row.decentralize }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>
