<script setup lang="ts">
import { EDITIONS } from '~/data/catalog'

const eclipse = EDITIONS.find(e => e.slug === 'eclipse')!
const decentralize = EDITIONS.find(e => e.slug === 'decentralize')!
</script>

<template>
  <div>
    <!-- Eclipse: primary general-purpose distribution -->
    <section class="py-20 sm:py-28 lg:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div class="site-container">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <AnimationReveal class="lg:col-span-7">
            <div class="aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden surface-frame bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/eclipse/fastfetch.webp')"
                alt="Konsole fastfetch output inside Snigdha OS Eclipse showing Linux 7.3.11-arch1-2 and KDE Plasma 6.8.4"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top"
              >
            </div>
            <p class="mt-3 text-xs text-[var(--ink-muted)]">
              Live QEMU/KVM capture from Eclipse 2026.12.31 (zsh, Starship, fastfetch — 945 packages).
            </p>
          </AnimationReveal>

          <AnimationReveal class="lg:col-span-5 space-y-6" :delay="0.08">
            <div class="space-y-3">
              <UiStatusBadge :status="eclipse.status" />
              <h2 class="font-display text-[2.4rem] sm:text-5xl leading-[1.05] tracking-[-0.025em] text-[var(--ink-primary)]">
                Snigdha OS Eclipse
              </h2>
              <p class="text-[15px] font-medium text-[var(--ink-brand)]">
                {{ eclipse.tagline }}
              </p>
            </div>

            <p class="text-base leading-[1.68] text-[var(--ink-secondary)]">
              {{ eclipse.summary }}
            </p>

            <dl class="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)] text-sm">
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[var(--ink-muted)]">Environment</dt>
                <dd class="text-[var(--ink-primary)] text-right">KDE Plasma 6.8.4, Wayland</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[var(--ink-muted)]">Installer</dt>
                <dd class="text-[var(--ink-primary)] text-right">Calamares 3.4.3 (Btrfs, ext4, LUKS2)</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[var(--ink-muted)]">Boot stack</dt>
                <dd class="text-[var(--ink-primary)] text-right">UEFI GRUB, Dracut on target</dd>
              </div>
            </dl>

            <p class="text-xs leading-relaxed text-[var(--ink-muted)]">
              No stable ISO is published yet. Release-tag builds remain gated until <code class="font-mono text-[11px]">snigdhaos-keyring</code> lands in <code class="font-mono text-[11px]">[snigdhaos-core]</code>.
            </p>

            <div class="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
              <NuxtLink to="/editions/eclipse" class="btn-primary">
                Explore Eclipse
              </NuxtLink>
              <NuxtLink to="/editions" class="btn-quiet">
                Compare editions
              </NuxtLink>
            </div>
          </AnimationReveal>
        </div>
      </div>
    </section>

    <!-- Decentralize: distinct privacy and security identity -->
    <section class="relative py-20 sm:py-28 lg:py-32 border-b border-white/10 bg-[#06080c] text-[#eff2f8] overflow-hidden">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          :src="useAssetUrl('/artwork/brandmark-topographic.webp')"
          alt=""
          loading="lazy"
          class="w-full h-full object-cover object-center opacity-[0.2]"
        >
        <div class="absolute inset-0 bg-gradient-to-r from-[#06080c]/95 via-[#06080c]/82 to-[#06080c]/75" />
      </div>

      <div class="site-container relative">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <AnimationReveal class="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div class="space-y-3">
              <p class="inline-flex items-center gap-2 text-[13px] font-medium text-[#d6a566]">
                <span class="w-1.5 h-1.5 rounded-full bg-[#d6a566]" aria-hidden="true" />
                <span>{{ decentralize.versionLabel }} · Experimental live edition</span>
              </p>
              <h2 class="font-display text-[2.4rem] sm:text-5xl leading-[1.05] tracking-[-0.025em] text-[#eff2f8]">
                Snigdha OS Decentralize
              </h2>
              <p class="text-[15px] font-medium text-[#9bbbf4]">
                {{ decentralize.tagline }}
              </p>
            </div>

            <p class="text-base leading-[1.68] text-[#a6b0c3]">
              {{ decentralize.summary }}
            </p>

            <dl class="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[#7c869b]">Compositor</dt>
                <dd class="text-[#eff2f8] text-right">Sway (Wayland)</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[#7c869b]">Network boundary</dt>
                <dd class="text-[#eff2f8] text-right">NetGuard fail-closed Tor &amp; nftables</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="text-[#7c869b]">Persistence</dt>
                <dd class="text-[#eff2f8] text-right">Amnesic RAM + optional LUKS2</dd>
              </div>
            </dl>

            <p class="text-xs leading-relaxed text-[#7c869b]">
              Not declared final stable. Do not rely on Decentralize for life-critical anonymity until independent security auditing is complete.
            </p>

            <div class="pt-1">
              <NuxtLink
                to="/editions/decentralize"
                class="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-white/25 text-sm font-medium text-[#eff2f8] hover:bg-white/10 transition-colors"
              >
                Read Decentralize brief
              </NuxtLink>
            </div>
          </AnimationReveal>

          <AnimationReveal class="lg:col-span-7 order-1 lg:order-2" :delay="0.08">
            <div class="aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 bg-[#080a0f]" style="box-shadow: 0 36px 90px -30px rgba(0, 0, 0, 0.9);">
              <img
                :src="useAssetUrl('/screenshots/decentralize/network.webp')"
                alt="Snigdha Security Center inside Decentralize showing NetGuard Tor lifecycle and nftables firewall policy"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-left-top"
              >
            </div>
            <p class="mt-3 text-xs text-[#7c869b]">
              Snigdha Security Center — NetGuard Tor &amp; nftables firewall posture inside Decentralize.
            </p>
          </AnimationReveal>
        </div>
      </div>
    </section>
  </div>
</template>
