<script setup lang="ts">
import { ArrowUpRight, AlertTriangle, CheckCircle2, Download } from 'lucide-vue-next'
import type { EditionSpec } from '~/data/catalog'

const props = defineProps<{
  edition: EditionSpec
}>()

const { findProjectByPath } = useGitLabData()

const relatedProjects = computed(() =>
  props.edition.relatedRepos
    .map(path => findProjectByPath(path))
    .filter((p): p is NonNullable<typeof p> => Boolean(p)),
)
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs
        :items="[
          { name: 'Home', path: '/' },
          { name: 'Editions', path: '/editions' },
          { name: edition.name.replace('Snigdha OS ', ''), path: `/editions/${edition.slug}` },
        ]"
      />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--border-subtle)] items-start">
        <div class="lg:col-span-7 space-y-5">
          <UiStatusBadge :status="edition.status" :label="edition.versionLabel" />
          <h1 class="font-display text-5xl sm:text-6xl lg:text-[4.25rem] tracking-[-0.028em] leading-[1.02] text-[var(--ink-primary)]">
            {{ edition.name }}
          </h1>
          <p class="text-lg font-medium text-[var(--ink-brand)]">{{ edition.tagline }}</p>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)] max-w-[60ch]">
            {{ edition.summary }}
          </p>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2">
            <a
              v-if="edition.downloadUrl"
              :href="edition.downloadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              <Download class="w-4 h-4" />
              <span>{{ edition.downloadLabel || 'Download ISO' }}</span>
            </a>
            <a
              :href="edition.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              :class="edition.downloadUrl ? 'btn-outline' : 'btn-primary'"
            >
              <span>Source repository</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
            <a
              :href="edition.docsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-quiet"
            >
              <span>Documentation</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
            <a
              v-if="edition.portalUrl"
              :href="edition.portalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-quiet"
            >
              <span>Edition web portal repo</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <aside class="lg:col-span-5 pt-2 lg:pl-6 lg:border-l border-[var(--border-subtle)]">
          <h2 class="text-xs font-medium text-[var(--ink-muted)] mb-4">Verified technical specification</h2>
          <dl class="divide-y divide-[var(--border-subtle)] text-sm">
            <div class="py-3 flex justify-between gap-4">
              <dt class="text-[var(--ink-muted)]">Architecture</dt>
              <dd class="font-mono text-right text-[var(--ink-primary)]">{{ edition.architecture }}</dd>
            </div>
            <div class="py-3 flex justify-between gap-4">
              <dt class="text-[var(--ink-muted)]">Desktop</dt>
              <dd class="text-right text-[var(--ink-primary)]">{{ edition.desktop }}</dd>
            </div>
            <div class="py-3 flex justify-between gap-4">
              <dt class="text-[var(--ink-muted)]">Bootloader</dt>
              <dd class="text-right text-[var(--ink-primary)]">{{ edition.bootloader }}</dd>
            </div>
            <div class="py-3 flex justify-between gap-4">
              <dt class="text-[var(--ink-muted)]">Initramfs</dt>
              <dd class="text-right text-[var(--ink-primary)]">{{ edition.initramfs }}</dd>
            </div>
            <div class="py-3 flex justify-between gap-4">
              <dt class="text-[var(--ink-muted)]">Installer / model</dt>
              <dd class="text-right text-[var(--ink-primary)]">{{ edition.installer }}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <!-- Status notice -->
      <div
        class="my-10 rounded-xl border p-5 flex items-start gap-3"
        :class="
          edition.status === 'rc'
            ? 'bg-[var(--status-warn-bg)] border-[var(--status-warn)]/30 text-[var(--ink-primary)]'
            : 'bg-[var(--status-dev-bg)] border-[var(--status-dev)]/30 text-[var(--ink-primary)]'
        "
      >
        <AlertTriangle class="w-5 h-5 shrink-0 mt-0.5" :class="edition.status === 'rc' ? 'text-[var(--status-warn)]' : 'text-[var(--ink-brand)]'" />
        <div class="text-sm leading-relaxed">
          <p class="font-semibold mb-1">Release availability notice</p>
          <p class="text-[var(--ink-secondary)]">{{ edition.statusNote }}</p>
        </div>
      </div>

      <!-- Real Decentralize screenshots when viewing Decentralize -->
      <section v-if="edition.slug === 'decentralize'" class="py-10 border-b border-[var(--border-subtle)]">
        <h2 class="font-display text-3xl text-[var(--ink-primary)] mb-2">
          Real captures from Decentralize
        </h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-6">
          Direct captures of the Snigdha Security Center running inside the Decentralize live environment.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <figure>
            <div class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/decentralize/network.webp')"
                alt="Snigdha Security Center showing NetGuard Tor and nftables firewall policy"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-left-top"
              >
            </div>
            <figcaption class="pt-3 text-xs text-[var(--ink-secondary)]">NetGuard Tor &amp; nftables firewall posture</figcaption>
          </figure>
          <figure>
            <div class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/decentralize/dashboard.webp')"
                alt="Snigdha Security Center overview reporting active security invariant status"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-left-top"
              >
            </div>
            <figcaption class="pt-3 text-xs text-[var(--ink-secondary)]">Security Center invariant overview</figcaption>
          </figure>
          <figure>
            <div class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080a0f]">
              <img
                :src="useAssetUrl('/screenshots/decentralize/amnesia.webp')"
                alt="Snigdha Security Center Amnesia Session posture panel"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-left-top"
              >
            </div>
            <figcaption class="pt-3 text-xs text-[var(--ink-secondary)]">Amnesia session verification panel</figcaption>
          </figure>
        </div>
      </section>

      <!-- Real Eclipse screenshots when viewing Eclipse -->
      <section v-if="edition.slug === 'eclipse'" class="py-10 border-b border-[var(--border-subtle)]">
        <h2 class="font-display text-3xl text-[var(--ink-primary)] mb-2">
          Real captures from Eclipse 2026.12.31
        </h2>
        <p class="text-sm text-[var(--ink-secondary)] mb-6">
          Direct screenshots from the booted QEMU/KVM live ISO session (1280×800, KDE Plasma 6.8.4 Wayland, Linux 7.3.11-arch1-2, 945 packages).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <figure class="rounded-2xl surface-card overflow-hidden">
            <img
              :src="useAssetUrl('/screenshots/eclipse/grub-menu.webp')"
              alt="Snigdha OS Eclipse UEFI GRUB bootloader menu"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              class="w-full aspect-[16/10] object-cover object-top"
            >
            <figcaption class="px-4 py-3 text-xs text-[var(--ink-secondary)]">UEFI GRUB bootloader menu</figcaption>
          </figure>
          <figure class="rounded-2xl surface-card overflow-hidden">
            <img
              :src="useAssetUrl('/screenshots/eclipse/desktop-dark.webp')"
              alt="Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              class="w-full aspect-[16/10] object-cover object-top"
            >
            <figcaption class="px-4 py-3 text-xs text-[var(--ink-secondary)]">Dark Obsidian Plasma 6.8.4 desktop</figcaption>
          </figure>
          <figure class="rounded-2xl surface-card overflow-hidden">
            <img
              :src="useAssetUrl('/screenshots/eclipse/fastfetch.webp')"
              alt="Konsole fastfetch output inside Snigdha OS Eclipse"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              class="w-full aspect-[16/10] object-cover object-top"
            >
            <figcaption class="px-4 py-3 text-xs text-[var(--ink-secondary)]">fastfetch specs inside the live VM</figcaption>
          </figure>
        </div>
      </section>

      <!-- Architecture pillars -->
      <section class="py-10 border-b border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-8">Architecture pillars</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="pillar in edition.pillars" :key="pillar.title" class="rounded-2xl surface-card p-6">
            <h3 class="text-base font-semibold text-[var(--ink-primary)] mb-2">{{ pillar.title }}</h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ pillar.description }}</p>
          </div>
        </div>
      </section>

      <!-- Capabilities -->
      <section class="py-12 border-b border-[var(--border-subtle)]">
        <h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mb-6">Capabilities & status</h2>
        <div class="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <div
            v-for="cap in edition.capabilities"
            :key="cap.label"
            class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ cap.label }}</p>
              <p class="text-sm text-[var(--ink-secondary)] mt-0.5">{{ cap.detail }}</p>
            </div>
            <UiStatusBadge :status="cap.status" compact class="self-start sm:self-center" />
          </div>
        </div>
      </section>

      <!-- Audience & Notes -->
      <section class="py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 border-b border-[var(--border-subtle)]">
        <div>
          <h2 class="text-xl font-semibold text-[var(--ink-primary)] mb-4">Intended audience</h2>
          <ul class="space-y-3">
            <li v-for="aud in edition.audience" :key="aud" class="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
              <CheckCircle2 class="w-4 h-4 text-[var(--ink-brand)] shrink-0 mt-0.5" />
              <span>{{ aud }}</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-[var(--ink-primary)] mb-4">Installation & verification notes</h2>
          <ul class="space-y-3">
            <li v-for="note in edition.installationNotes" :key="note" class="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
              <span>{{ note }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Related GitLab repositories -->
      <section v-if="relatedProjects.length > 0" class="pt-12">
        <h2 class="text-xl font-semibold text-[var(--ink-primary)] mb-5">Related GitLab repositories</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            v-for="repo in relatedProjects"
            :key="repo.id"
            :href="repo.webUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group rounded-xl surface-card p-5 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
          >
            <div>
              <div class="flex items-start justify-between gap-2 mb-2">
                <p class="font-mono text-xs font-medium text-[var(--ink-brand)] break-all">
                  {{ repo.pathWithNamespace.replace('SnigdhaOS/', '') }}
                </p>
                <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] shrink-0" />
              </div>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
                {{ repo.description || repo.category }}
              </p>
            </div>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>
