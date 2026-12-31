<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import { APPS_CATALOG } from '~/data/catalog'
import { formatShortDate } from '~/utils/gitlab'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const app = computed(() => APPS_CATALOG.find(a => a.slug === slug.value))

if (!app.value) {
  throw createError({ statusCode: 404, statusMessage: 'Application not found' })
}

const { findProjectByPath } = useGitLabData()
const repoMeta = computed(() => (app.value ? findProjectByPath(app.value.repoPath) : undefined))

useSiteSeo({
  title: `${app.value.name} — Applications`,
  description: app.value.summary,
  path: `/apps/${app.value.slug}`,
  ...(app.value.screenshot
    ? {
        image: app.value.screenshot.src,
        imageAlt: app.value.screenshot.alt,
        imageWidth: 1280,
        imageHeight: 800,
      }
    : {}),
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Applications', path: '/apps' },
    { name: app.value.name, path: `/apps/${app.value.slug}` },
  ],
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: `Snigdha OS ${app.value.name}`,
        applicationCategory: 'SystemApplication',
        operatingSystem: 'Linux (Arch Linux)',
        description: app.value.summary,
        inLanguage: 'en',
        url: `https://snigdhaos.org/apps/${app.value.slug}`,
        codeRepository: app.value.repoUrl,
        author: { '@id': 'https://snigdhaos.org/#organization' },
        publisher: { '@id': 'https://snigdhaos.org/#organization' },
        ...(app.value.screenshot
          ? { image: `https://snigdhaos.org${app.value.screenshot.src}` }
          : {}),
      }),
    },
  ],
})
</script>

<template>
  <div v-if="app" class="py-14 sm:py-20">
    <div class="site-container max-w-4xl">
      <UiBreadcrumbs
        :items="[
          { name: 'Home', path: '/' },
          { name: 'Applications', path: '/apps' },
          { name: app.name, path: `/apps/${app.slug}` },
        ]"
      />

      <div class="space-y-5 pb-10 border-b border-[var(--border-subtle)]">
        <div class="flex flex-wrap items-center gap-3">
          <UiStatusBadge :status="app.status" />
          <span class="text-xs font-medium text-[var(--ink-muted)]">{{ app.category }}</span>
        </div>

        <div class="flex items-center gap-4">
          <img
            v-if="app.icon"
            :src="useAssetUrl(app.icon)"
            :alt="`${app.name} icon`"
            width="56"
            height="56"
            class="w-14 h-14 rounded-2xl shrink-0"
          >
          <h1 class="font-display text-5xl sm:text-6xl tracking-[-0.025em] text-[var(--ink-primary)]">
            {{ app.name }}
          </h1>
        </div>
        <p class="text-lg leading-relaxed text-[var(--ink-secondary)] max-w-[60ch]">
          {{ app.summary }}
        </p>

        <div class="flex flex-wrap gap-2 pt-1">
          <span
            v-for="tech in app.stack"
            :key="tech"
            class="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
          >
            {{ tech }}
          </span>
        </div>

        <div class="flex flex-wrap gap-3 pt-3">
          <a
            :href="app.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
          >
            <span>View source on GitLab</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
          <NuxtLink
            to="/apps"
            class="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
          >
            <ArrowLeft class="w-4 h-4" />
            <span>All applications</span>
          </NuxtLink>
        </div>
      </div>

      <figure
        v-if="app.screenshot"
        class="mt-10 rounded-2xl border border-[var(--border-strong)] overflow-hidden bg-[#0a0f18]"
        style="box-shadow: var(--shadow-window);"
      >
        <img
          :src="useAssetUrl(app.screenshot.src)"
          :alt="app.screenshot.alt"
          width="1280"
          height="800"
          class="w-full aspect-[16/10] object-cover object-top"
        >
        <figcaption class="px-5 py-3 text-xs text-[var(--ink-muted)] bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
          {{ app.screenshot.caption }}
        </figcaption>
      </figure>

      <section class="py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div class="md:col-span-7 space-y-4">
          <h2 class="text-xl font-semibold text-[var(--ink-primary)]">Verified repository highlights</h2>
          <ul class="space-y-3">
            <li
              v-for="point in app.highlights"
              :key="point"
              class="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]"
            >
              <CheckCircle2 class="w-4 h-4 text-[var(--ink-brand)] shrink-0 mt-1" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <aside class="md:col-span-5 rounded-2xl surface-card p-6 space-y-3 text-sm h-fit">
          <h2 class="text-sm font-semibold text-[var(--ink-primary)]">Repository metadata</h2>
          <dl class="divide-y divide-[var(--border-subtle)]">
            <div class="py-2.5">
              <dt class="text-xs text-[var(--ink-muted)]">Path</dt>
              <dd class="font-mono text-xs text-[var(--ink-primary)] mt-1 break-all">{{ app.repoPath }}</dd>
            </div>
            <div v-if="repoMeta" class="py-2.5 flex justify-between gap-3">
              <dt class="text-xs text-[var(--ink-muted)]">Last activity</dt>
              <dd class="font-mono text-xs text-[var(--ink-primary)]">{{ formatShortDate(repoMeta.lastActivityAt) }}</dd>
            </div>
            <div v-if="repoMeta" class="py-2.5 flex justify-between gap-3">
              <dt class="text-xs text-[var(--ink-muted)]">Default branch</dt>
              <dd class="font-mono text-xs text-[var(--ink-primary)]">{{ repoMeta.defaultBranch }}</dd>
            </div>
            <div class="py-2.5 flex justify-between gap-3">
              <dt class="text-xs text-[var(--ink-muted)]">Release status</dt>
              <dd class="text-xs text-[var(--ink-primary)]">No published stable release yet</dd>
            </div>
          </dl>
        </aside>
      </section>
    </div>
  </div>
</template>
