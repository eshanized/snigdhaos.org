<script setup lang="ts">
import { ArrowRight, Lock, Layers } from 'lucide-vue-next'
import { EDITIONS } from '~/data/catalog'

const eclipse = EDITIONS.find(e => e.slug === 'eclipse')!
const decentralize = EDITIONS.find(e => e.slug === 'decentralize')!
</script>

<template>
  <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
    <div class="site-container">
      <AnimationReveal>
        <UiSectionHeader
          kicker="Editions"
          title="Two distinct distributions, one engineering foundation"
          description="Each Snigdha OS edition is scoped to a specific threat model and workflow rather than bundling competing goals into a single image."
        />
      </AnimationReveal>

      <div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Eclipse -->
        <AnimationReveal :delay="0.06">
          <article class="h-full rounded-2xl surface-card p-7 sm:p-9 flex flex-col justify-between hover:border-[var(--border-brand)] transition-colors">
            <div>
              <div class="flex items-start justify-between gap-4 mb-6">
                <span class="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--ink-brand)] flex items-center justify-center border border-[var(--border-brand)]/40">
                  <Layers class="w-5 h-5" aria-hidden="true" />
                </span>
                <UiStatusBadge :status="eclipse.status" />
              </div>

              <h3 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                {{ eclipse.name }}
              </h3>
              <p class="mt-2 text-sm font-medium text-[var(--ink-brand)]">
                {{ eclipse.tagline }}
              </p>
              <p class="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {{ eclipse.summary }}
              </p>

              <dl class="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-2.5 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Desktop</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">KDE Plasma 6 Wayland</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Installer</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">Calamares 3.4.3</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Target initramfs</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">Dracut (UEFI GRUB)</dd>
                </div>
              </dl>

              <p class="mt-5 text-xs leading-relaxed text-[var(--ink-muted)] bg-[var(--bg-subtle)] rounded-lg p-3 border border-[var(--border-subtle)]">
                {{ eclipse.statusNote }}
              </p>
            </div>

            <div class="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <NuxtLink
                to="/editions/eclipse"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
              >
                <span>View Eclipse architecture</span>
                <ArrowRight class="w-4 h-4" aria-hidden="true" />
              </NuxtLink>
              <span class="font-mono text-xs text-[var(--ink-muted)]">x86_64</span>
            </div>
          </article>
        </AnimationReveal>

        <!-- Decentralize -->
        <AnimationReveal :delay="0.12">
          <article class="h-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-7 sm:p-9 flex flex-col justify-between hover:border-[var(--status-warn)]/40 transition-colors">
            <div>
              <div class="flex items-start justify-between gap-4 mb-6">
                <span class="w-11 h-11 rounded-xl bg-[var(--status-warn-bg)] text-[var(--status-warn)] flex items-center justify-center border border-[var(--status-warn)]/25">
                  <Lock class="w-5 h-5" aria-hidden="true" />
                </span>
                <UiStatusBadge :status="decentralize.status" :label="decentralize.versionLabel" />
              </div>

              <h3 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                {{ decentralize.name }}
              </h3>
              <p class="mt-2 text-sm font-medium text-[var(--status-warn)]">
                {{ decentralize.tagline }}
              </p>
              <p class="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {{ decentralize.summary }}
              </p>

              <dl class="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-2.5 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Desktop</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">Sway (Wayland)</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Networking</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">NetGuard (Tor kill switch)</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[var(--ink-muted)]">Storage model</dt>
                  <dd class="text-right font-medium text-[var(--ink-primary)]">Amnesic RAM + LUKS2</dd>
                </div>
              </dl>

              <p class="mt-5 text-xs leading-relaxed text-[var(--ink-muted)] bg-[var(--bg-surface)] rounded-lg p-3 border border-[var(--border-subtle)]">
                {{ decentralize.statusNote }}
              </p>
            </div>

            <div class="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <NuxtLink
                to="/editions/decentralize"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--ink-brand)] transition-colors"
              >
                <span>View Decentralize details</span>
                <ArrowRight class="w-4 h-4" aria-hidden="true" />
              </NuxtLink>
              <span class="font-mono text-xs text-[var(--ink-muted)]">Live RC</span>
            </div>
          </article>
        </AnimationReveal>
      </div>
    </div>
  </section>
</template>
