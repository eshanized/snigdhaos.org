<script setup lang="ts">
import { ArrowUpRight, Download } from 'lucide-vue-next'
import { EDITIONS } from '~/data/catalog'

useSiteSeo({
  title: 'Editions & Targets',
  description:
    'Compare Snigdha OS Eclipse (KDE Plasma 6 Wayland desktop), Decentralize (amnesic Tor-enforced live OS), and Snigdha OS WSL (Arch WSL 2 developer rootfs).',
  path: '/editions',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Editions', path: '/editions' },
  ],
})

const eclipse = EDITIONS.find(e => e.slug === 'eclipse')!
const decentralize = EDITIONS.find(e => e.slug === 'decentralize')!

const comparisonRows = [
  { label: 'Primary purpose', eclipse: 'Everyday desktop & development', decentralize: 'Privacy, amnesia & security testing', wsl: 'Developer shell & toolchain on Windows' },
  { label: 'Desktop / UI', eclipse: 'KDE Plasma 6.8.4 (Wayland)', decentralize: 'Sway (Wayland)', wsl: 'Zsh-first CLI + WSLg ready' },
  { label: 'Boot & verification', eclipse: 'UEFI-only GRUB', decentralize: 'UEFI GRUB / BIOS syslinux (UKI hooks not default-wired)', wsl: 'Microsoft WSL 2 + native OOBE' },
  { label: 'Initramfs / image', eclipse: 'mkinitcpio (live) / Dracut (target)', decentralize: 'Archiso erofs/lzma + linux-hardened', wsl: 'Clean pacstrap rootfs (.wsl)' },
  { label: 'Storage model', eclipse: 'Calamares 3.4.3 (Btrfs, ext4, LUKS2)', decentralize: 'RAM-only live + optional LUKS2 persistence', wsl: 'WSL 2 virtual disk (UID 1000)' },
  { label: 'Networking policy', eclipse: 'Standard desktop networking', decentralize: 'NetGuard fail-closed Tor (nftables)', wsl: 'Windows host interop' },
  { label: 'Current status', eclipse: 'v2026.12.31 (signed; live QEMU/KVM verified)', decentralize: 'v2026.11.29-rc2 (stable blocked pending audit)', wsl: 'v1.0.0 (signed; wsl-base & wsl-developer; Windows test pending)' },
]
</script>

<template>
  <div>
    <section class="pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-[var(--border-subtle)]">
      <div class="site-container">
        <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Editions', path: '/editions' }]" />
        <UiSectionHeader
          as="h1"
          kicker="runtime targets"
          title="Three Arch Linux targets, distinct mandates."
          description="Eclipse, Decentralize, and Snigdha OS WSL share Snigdha OS engineering standards while staying strictly separated by threat model and runtime boundary."
        />
      </div>
    </section>

    <!-- Eclipse band -->
    <section class="py-14 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div class="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-7">
          <div class="aspect-[16/10] rounded-[20px] overflow-hidden kdec-frame bg-[#0b0d11]">
            <img
              :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
              alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop"
              width="1280"
              height="800"
              class="w-full h-full object-cover object-top"
            >
          </div>
        </div>
        <div class="lg:col-span-5 space-y-4">
          <UiStatusBadge :status="eclipse.status" />
          <h2 class="font-display text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]">
            {{ eclipse.name }}
          </h2>
          <p class="text-[14.5px] font-medium text-[var(--ink-focus)]">{{ eclipse.tagline }}</p>
          <p class="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">{{ eclipse.summary }}</p>
          <p class="text-xs leading-relaxed text-[var(--ink-muted)] pt-3 border-t border-[var(--border-subtle)]">{{ eclipse.statusNote }}</p>
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <a
              v-if="eclipse.downloadUrl"
              :href="eclipse.downloadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              <Download class="w-4 h-4" />
              <span>Download ISO ({{ eclipse.downloadSize }})</span>
            </a>
            <NuxtLink to="/editions/eclipse" class="btn-outline">Inspect Eclipse</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Decentralize band -->
    <section class="relative py-14 sm:py-20 border-b border-white/10 bg-[#0d1119] text-[#edf1f9] overflow-hidden">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <img :src="useAssetUrl('/artwork/brandmark-topographic.webp')" alt="" loading="lazy" class="w-full h-full object-cover opacity-[0.16]">
        <div class="absolute inset-0 bg-gradient-to-r from-[#0d1119]/96 via-[#0d1119]/86 to-[#0d1119]/75" />
      </div>
      <div class="site-container relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-5 space-y-4 order-2 lg:order-1">
          <p class="inline-flex items-center gap-2 text-[12.5px] font-mono text-[#e0b06e]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#e0b06e]" aria-hidden="true" />
            <span>{{ decentralize.versionLabel }} · stable blocked</span>
          </p>
          <h2 class="font-display text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.06] text-[#edf1f9]">
            {{ decentralize.name }}
          </h2>
          <p class="text-[14.5px] font-medium text-[#72dad0]">{{ decentralize.tagline }}</p>
          <p class="text-sm sm:text-[15px] leading-relaxed text-[#a4b2c8]">{{ decentralize.summary }}</p>
          <p class="text-xs leading-relaxed text-[#8896ae] pt-3 border-t border-white/10">{{ decentralize.statusNote }}</p>
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <a
              v-if="decentralize.downloadUrl"
              :href="decentralize.downloadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#edf1f9] hover:bg-white text-[#0d1119] text-sm font-medium transition-colors"
            >
              <Download class="w-4 h-4" />
              <span>Download ISO ({{ decentralize.downloadSize }})</span>
            </a>
            <NuxtLink
              to="/editions/decentralize"
              class="inline-flex items-center justify-center h-11 px-5 rounded-full border border-white/25 text-sm font-medium text-[#edf1f9] hover:border-white hover:bg-white/10 transition-colors"
            >
              Read Decentralize brief
            </NuxtLink>
          </div>
        </div>
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="aspect-[16/10] rounded-[20px] overflow-hidden border border-white/15 bg-[#0b0d11]">
            <img
              :src="useAssetUrl('/screenshots/decentralize/dashboard.webp')"
              alt="Snigdha Security Center inside Decentralize surfacing active invariant checks"
              width="1280"
              height="800"
              loading="lazy"
              class="w-full h-full object-cover object-left-top"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- WSL band -->
    <section class="py-14 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
      <div class="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-7">
          <div class="border border-[var(--border-strong)] rounded-[24px] bg-[#121317] text-[#f4f6fb] overflow-hidden">
            <div class="px-4 py-2 border-b border-white/10 bg-[#161b26] font-mono text-[11px] text-[#72dad0]">
              snigdhaos-wsl-x86_64.wsl — OOBE &amp; invariants
            </div>
            <pre class="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-[#edf1f9]/90"><code>$ snigdhaos-wsl doctor
[ok] release identity : Snigdha OS WSL (x86_64)
[ok] user provisioning: UID 1000 + wheel sudo (password required)
[ok] profile authority: packages/profiles (wsl edition)
[ok] repo trust       : [snigdhaos-core] fail-closed OpenPGP
[ok] desktop mode     : Zsh default · optional nested-Xephyr i3</code></pre>
          </div>
        </div>
        <div class="lg:col-span-5 space-y-4">
          <UiStatusBadge status="stable" label="v1.0.0 · signed" />
          <h2 class="font-display text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]">
            Snigdha OS WSL
          </h2>
          <p class="text-[14.5px] font-medium text-[var(--ink-highlight)]">Developer-first Arch Linux rootfs for WSL 2.</p>
          <p class="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Clean <code class="font-mono text-xs text-[var(--ink-primary)]">pacstrap</code> builds (<code class="font-mono text-xs text-[var(--ink-primary)]">wsl-base</code> 241 MiB and <code class="font-mono text-xs text-[var(--ink-primary)]">wsl-developer</code> 626 MiB) featuring native Microsoft WSL OOBE, Zsh-first developer tooling, Windows Terminal Eshanized Dark branding, and WSLg readiness.
          </p>
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs/-/releases/v1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              <Download class="w-4 h-4" />
              <span>Download WSL v1.0.0</span>
            </a>
            <a
              href="https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-outline"
            >
              <span>Inspect wsl-rootfs</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison table -->
    <section class="py-14 sm:py-20">
      <div class="site-container">
        <h2 class="font-display text-2xl sm:text-3xl tracking-[-0.02em] text-[var(--ink-primary)] mb-6">Side-by-side specification</h2>
        <div class="overflow-x-auto border border-[var(--border-subtle)] rounded-[24px] bg-[var(--bg-surface)]">
          <table class="w-full min-w-[780px] text-sm">
            <thead>
              <tr class="border-b border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--ink-muted)]">
                <th class="text-left py-3.5 px-5 font-medium w-[18%]">dimension</th>
                <th class="text-left py-3.5 px-5 font-medium text-[var(--ink-primary)] w-[28%]">Eclipse</th>
                <th class="text-left py-3.5 px-5 font-medium text-[var(--ink-primary)] w-[28%]">Decentralize</th>
                <th class="text-left py-3.5 px-5 font-medium text-[var(--ink-primary)] w-[26%]">WSL</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              <tr v-for="row in comparisonRows" :key="row.label">
                <td class="py-3.5 px-5 text-[var(--ink-muted)] font-medium">{{ row.label }}</td>
                <td class="py-3.5 px-5 text-[var(--ink-primary)]">{{ row.eclipse }}</td>
                <td class="py-3.5 px-5 text-[var(--ink-primary)]">{{ row.decentralize }}</td>
                <td class="py-3.5 px-5 text-[var(--ink-primary)]">{{ row.wsl }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
