<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { DEVELOPER_ECOSYSTEM, ENGINEERING_PILLARS } from '~/data/catalog'
import { formatShortDate } from '~/utils/gitlab'

const { recentlyActive, releases, syncedAt } = useGitLabData()
</script>

<template>
  <div>
    <!-- Developer Experience -->
    <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div class="site-container">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <AnimationReveal class="lg:col-span-5">
            <UiSectionHeader
              kicker="Developer experience"
              title="Ready for serious work without getting in everyone else’s way"
              description="Shell environments, editor profiles, shared Rust crates, and automated VM testing live in clean, opt-in repositories — keeping the base desktop approachable."
            />
            <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <figure class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#0a0f18]">
                <img
                  :src="useAssetUrl('/screenshots/eclipse/fastfetch.webp')"
                  alt="Konsole running fastfetch inside Snigdha OS Eclipse"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top"
                >
                <figcaption class="px-3 py-2 text-[11px] text-[var(--ink-muted)] bg-[var(--bg-surface)]">
                  Konsole · fastfetch (Linux 7.3.11)
                </figcaption>
              </figure>
              <figure class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#0a0f18]">
                <img
                  :src="useAssetUrl('/screenshots/eclipse/btop.webp')"
                  alt="Kitty terminal running btop++ inside Snigdha OS Eclipse"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top"
                >
                <figcaption class="px-3 py-2 text-[11px] text-[var(--ink-muted)] bg-[var(--bg-surface)]">
                  Kitty · btop++ telemetry
                </figcaption>
              </figure>
            </div>
          </AnimationReveal>

          <AnimationReveal class="lg:col-span-7" :delay="0.08">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <a
                v-for="item in DEVELOPER_ECOSYSTEM.slice(0, 6)"
                :key="item.path"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group pb-5 border-b border-[var(--border-subtle)] hover:border-[var(--border-brand)] transition-colors block"
              >
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <h3 class="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
                    {{ item.name }}
                  </h3>
                  <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] shrink-0" aria-hidden="true" />
                </div>
                <p class="font-mono text-[11px] text-[var(--ink-muted)] mb-2">{{ item.stack }}</p>
                <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.summary }}</p>
              </a>
            </div>
          </AnimationReveal>
        </div>
      </div>
    </section>

    <!-- Engineering & Reliability -->
    <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div class="site-container">
        <AnimationReveal>
          <UiSectionHeader
            kicker="Engineering and reliability"
            title="Governed by explicit standards, verified before release"
            description="Behind the desktop sits a structured repository ecosystem built around normative standards (SES), deterministic package resolution, OpenPGP signing, and automated QEMU/KVM testing."
          />
        </AnimationReveal>

        <div class="mt-12 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <a
            v-for="pillar in ENGINEERING_PILLARS"
            :key="pillar.repoPath"
            :href="pillar.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[var(--bg-subtle)] px-2 -mx-2 rounded-lg transition-colors"
          >
            <h3 class="md:col-span-4 text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors">
              {{ pillar.title }}
            </h3>
            <p class="md:col-span-5 text-sm text-[var(--ink-secondary)] leading-relaxed">
              {{ pillar.summary }}
            </p>
            <span class="md:col-span-3 md:text-right font-mono text-xs text-[var(--ink-muted)] inline-flex md:justify-end items-center gap-1">
              <span class="truncate">{{ pillar.repoPath.replace('SnigdhaOS/', '') }}</span>
              <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- Latest Activity (from real GitLab sync) -->
    <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div class="site-container">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <AnimationReveal>
            <UiSectionHeader
              kicker="Latest activity"
              title="Synced directly from GitLab"
              :description="`Snapshot captured ${formatShortDate(syncedAt)} from the public SnigdhaOS organization. No fabricated counters or activity.`"
            />
          </AnimationReveal>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4 shrink-0"
          >
            <span>Browse all projects</span>
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <AnimationReveal class="lg:col-span-5">
            <div class="h-full rounded-2xl surface-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div>
                <p class="text-xs font-medium text-[var(--ink-muted)] mb-4">Verified release spotlight</p>
                <div v-if="releases.length > 0" class="space-y-4">
                  <div v-for="rel in releases" :key="`${rel.projectPath}-${rel.tagName}`" class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-mono text-sm font-semibold text-[var(--ink-brand)]">{{ rel.tagName }}</span>
                      <UiStatusBadge status="stable" compact />
                    </div>
                    <h3 class="text-lg font-semibold text-[var(--ink-primary)]">{{ rel.name }}</h3>
                    <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ rel.description }}</p>
                    <p class="font-mono text-xs text-[var(--ink-muted)]">
                      Published {{ formatShortDate(rel.releasedAt) }} · {{ rel.projectPath.replace('SnigdhaOS/', '') }}
                    </p>
                  </div>
                </div>
                <p class="mt-6 pt-5 border-t border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--ink-muted)]">
                  Snigdha OS Eclipse has no published ISO release yet. Decentralize references release candidate <span class="font-mono text-[var(--ink-primary)]">2026.11.29-rc2</span> in its repository documentation.
                </p>
              </div>
              <NuxtLink
                to="/downloads"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-brand)] hover:underline underline-offset-4"
              >
                <span>Open releases overview</span>
                <ArrowRight class="w-4 h-4" aria-hidden="true" />
              </NuxtLink>
            </div>
          </AnimationReveal>

          <AnimationReveal class="lg:col-span-7" :delay="0.08">
            <div class="rounded-2xl surface-card overflow-hidden">
              <div class="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
                <p class="text-xs font-medium text-[var(--ink-muted)]">Recently updated repositories</p>
                <span class="font-mono text-[11px] text-[var(--ink-muted)]">ordered by last_activity_at</span>
              </div>
              <ul class="divide-y divide-[var(--border-subtle)]">
                <li v-for="repo in recentlyActive" :key="repo.id">
                  <a
                    :href="repo.webUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-start justify-between gap-4 px-6 py-3.5 hover:bg-[var(--bg-subtle)] transition-colors group"
                  >
                    <div class="min-w-0">
                      <p class="text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors truncate">
                        {{ repo.pathWithNamespace.replace('SnigdhaOS/', '') }}
                      </p>
                      <p class="text-xs text-[var(--ink-muted)] truncate mt-0.5">
                        {{ repo.description || repo.category }}
                      </p>
                    </div>
                    <span class="font-mono text-[11px] text-[var(--ink-muted)] whitespace-nowrap pt-0.5">
                      {{ formatShortDate(repo.lastActivityAt) }}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </AnimationReveal>
        </div>
      </div>
    </section>
  </div>
</template>
