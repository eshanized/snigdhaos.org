<script setup lang="ts">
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

const eclipse = EDITIONS.find(e => e.slug === 'eclipse')!
const decentralize = EDITIONS.find(e => e.slug === 'decentralize')!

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
  <div>
    <section class="pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[var(--border-subtle)]">
      <div class="site-container">
        <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Editions', path: '/editions' }]" />
        <UiSectionHeader
          as="h1"
          kicker="Editions"
          title="Two editions, distinct mandates."
          description="Eclipse and Decentralize share the Arch Linux baseline and Snigdha OS engineering standards, but they are scoped for fundamentally different workflows and threat models."
        />
      </div>
    </section>

    <!-- Eclipse band -->
    <section class="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div class="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-7">
          <div class="aspect-[16/10] rounded-xl overflow-hidden surface-frame bg-[#080a0f]">
            <img
              :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
              alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop"
              width="1280"
              height="800"
              class="w-full h-full object-cover object-top"
            >
          </div>
        </div>
        <div class="lg:col-span-5 space-y-5">
          <UiStatusBadge :status="eclipse.status" />
          <h2 class="font-display text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.05] text-[var(--ink-primary)]">
            {{ eclipse.name }}
          </h2>
          <p class="text-[15px] font-medium text-[var(--ink-brand)]">{{ eclipse.tagline }}</p>
          <p class="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">{{ eclipse.summary }}</p>
          <p class="text-xs leading-relaxed text-[var(--ink-muted)] pt-2 border-t border-[var(--border-subtle)]">{{ eclipse.statusNote }}</p>
          <div class="pt-2">
            <NuxtLink to="/editions/eclipse" class="btn-primary">Explore Eclipse</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Decentralize band -->
    <section class="relative py-16 sm:py-24 border-b border-white/10 bg-[#06080c] text-[#eff2f8] overflow-hidden">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <img :src="useAssetUrl('/artwork/brandmark-topographic.webp')" alt="" loading="lazy" class="w-full h-full object-cover opacity-[0.18]">
        <div class="absolute inset-0 bg-gradient-to-r from-[#06080c]/95 via-[#06080c]/84 to-[#06080c]/75" />
      </div>
      <div class="site-container relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-5 space-y-5 order-2 lg:order-1">
          <p class="inline-flex items-center gap-2 text-[13px] font-medium text-[#d6a566]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#d6a566]" aria-hidden="true" />
            <span>{{ decentralize.versionLabel }} · Experimental live edition</span>
          </p>
          <h2 class="font-display text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.05] text-[#eff2f8]">
            {{ decentralize.name }}
          </h2>
          <p class="text-[15px] font-medium text-[#9bbbf4]">{{ decentralize.tagline }}</p>
          <p class="text-sm sm:text-base leading-relaxed text-[#a6b0c3]">{{ decentralize.summary }}</p>
          <p class="text-xs leading-relaxed text-[#7c869b] pt-2 border-t border-white/10">{{ decentralize.statusNote }}</p>
          <div class="pt-2">
            <NuxtLink
              to="/editions/decentralize"
              class="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-white/25 text-sm font-medium text-[#eff2f8] hover:bg-white/10 transition-colors"
            >
              Read Decentralize brief
            </NuxtLink>
          </div>
        </div>
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#080a0f]">
            <img
              :src="useAssetUrl('/screenshots/decentralize/network.webp')"
              alt="Snigdha Security Center inside Decentralize showing NetGuard Tor and nftables firewall policy"
              width="1280"
              height="800"
              loading="lazy"
              class="w-full h-full object-cover object-left-top"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison table -->
    <section class="py-16 sm:py-24">
      <div class="site-container">
        <h2 class="font-display text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)] mb-8">Side-by-side specification</h2>
        <div class="overflow-x-auto">
          <table class="w-full min-w-[640px] text-sm border-t border-[var(--border-subtle)]">
            <thead>
              <tr class="border-b border-[var(--border-strong)]">
                <th class="text-left py-4 pr-6 font-medium text-[var(--ink-muted)] w-1/4">Dimension</th>
                <th class="text-left py-4 pr-6 font-medium text-[var(--ink-primary)] w-[37.5%]">Eclipse</th>
                <th class="text-left py-4 font-medium text-[var(--ink-primary)] w-[37.5%]">Decentralize</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              <tr v-for="row in comparisonRows" :key="row.label">
                <td class="py-4 pr-6 text-[var(--ink-muted)]">{{ row.label }}</td>
                <td class="py-4 pr-6 text-[var(--ink-primary)]">{{ row.eclipse }}</td>
                <td class="py-4 text-[var(--ink-primary)]">{{ row.decentralize }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
