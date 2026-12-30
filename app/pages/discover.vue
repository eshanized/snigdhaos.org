<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { ENGINEERING_PILLARS, OFFICIAL_CONTACTS } from '~/data/catalog'

useSiteSeo({
  title: 'Discover Snigdha OS',
  description:
    'Learn why Snigdha OS exists, how its Arch Linux architecture is organized, how the Plasma 6 desktop and native apps fit together, and what the Snigdha OS Engineering Standards cover.',
  path: '/discover',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Discover', path: '/discover' },
  ],
})

const layers = [
  {
    name: 'Distributions & ISO builders',
    detail: 'Archiso recipes for Eclipse (general-purpose KDE Plasma 6) and Decentralize (amnesic Sway security edition), coordinated by snigdhaos-build.',
  },
  {
    name: 'Packages & trust infrastructure',
    detail: 'Deterministic package manifests in packages/profiles, split metapackages, binary repository tooling, and OpenPGP keyring management.',
  },
  {
    name: 'Core system integration',
    detail: 'Vendor Dracut configs, unified system config split-packages, pacman UX integration, and POSIX/Bash shared shell libraries.',
  },
  {
    name: 'Desktop & developer experience',
    detail: 'Liquid Glass KDE Plasma 6 themes, KDecoration3 plugin, Órbita Libre 4.5 icons, browser/terminal/editor configs, and 8K wallpaper sets.',
  },
  {
    name: 'First-party applications & QA',
    detail: 'Rust-backed system tools (Atlas, DevStudio, Setup Assistant, Updater, Backup, Rescue, Hardware Tool) and DistroLab VM testing.',
  },
]
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'Discover', path: '/discover' }]" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-[var(--border-subtle)]">
        <div class="lg:col-span-7">
          <UiSectionHeader
            as="h1"
            kicker="Discover"
            title="Built as a coherent operating system, not a loose theme pack"
            description="Snigdha OS brings together Arch Linux fundamentals, maintainable split-package engineering, and carefully designed desktop experiences under one public GitLab organization."
          />
        </div>
        <div class="lg:col-span-5 rounded-2xl surface-card p-6 space-y-4">
          <h2 class="text-sm font-semibold text-[var(--ink-primary)]">Who Snigdha OS is for</h2>
          <ul class="space-y-2.5 text-sm text-[var(--ink-secondary)]">
            <li class="flex gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
              <span>Desktop users who want Arch Linux currency with refined KDE Plasma 6 defaults.</span>
            </li>
            <li class="flex gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
              <span>Developers who appreciate modular shell, editor, terminal, and Rust libraries.</span>
            </li>
            <li class="flex gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
              <span>Privacy and security researchers evaluating Decentralize’s amnesic live design.</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Architecture Stack -->
      <section class="py-16 border-b border-[var(--border-subtle)]">
        <AnimationReveal>
          <UiSectionHeader
            kicker="System architecture"
            title="Five layers working together"
            description="Each layer lives in dedicated repositories with explicit boundaries so updates to themes, tools, or distributions stay predictable."
          />
        </AnimationReveal>

        <div class="mt-10 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <div
            v-for="(layer, idx) in layers"
            :key="layer.name"
            class="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
          >
            <span class="md:col-span-1 font-mono text-xs text-[var(--ink-brand)]">0{{ idx + 1 }}</span>
            <h3 class="md:col-span-4 text-lg font-semibold text-[var(--ink-primary)]">{{ layer.name }}</h3>
            <p class="md:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">{{ layer.detail }}</p>
          </div>
        </div>
      </section>

      <!-- Engineering Standards -->
      <section class="py-16">
        <AnimationReveal>
          <UiSectionHeader
            kicker="Engineering standards (SES)"
            title="Documented rules, not informal habits"
            description="The Snigdha OS Engineering Standards define repository profiles, JSON schemas, shared GitLab CI templates, and compliance checks across the organization."
          />
        </AnimationReveal>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <a
            v-for="pillar in ENGINEERING_PILLARS"
            :key="pillar.repoPath"
            :href="pillar.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group rounded-2xl surface-card p-6 hover:border-[var(--border-brand)] transition-colors flex flex-col justify-between"
          >
            <div>
              <div class="flex items-start justify-between gap-2 mb-3">
                <h3 class="text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
                  {{ pillar.title }}
                </h3>
                <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] shrink-0" />
              </div>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ pillar.summary }}</p>
            </div>
            <p class="mt-5 pt-4 border-t border-[var(--border-subtle)] font-mono text-xs text-[var(--ink-muted)] truncate">
              {{ pillar.repoPath.replace('SnigdhaOS/', '') }}
            </p>
          </a>
        </div>

        <div class="mt-12 flex flex-wrap gap-3">
          <NuxtLink
            to="/editions"
            class="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
          >
            <span>Compare editions</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
          <a
            :href="OFFICIAL_CONTACTS.gitlabOrg"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
          >
            <span>Explore GitLab org</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  </div>
</template>
