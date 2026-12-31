<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Terminal } from 'lucide-vue-next'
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
            <div v-if="app.version" class="py-2.5 flex justify-between gap-3">
              <dt class="text-xs text-[var(--ink-muted)]">Source version</dt>
              <dd class="font-mono text-xs text-[var(--ink-primary)]">{{ app.version }}</dd>
            </div>
            <div v-if="app.license" class="py-2.5 flex justify-between gap-3">
              <dt class="text-xs text-[var(--ink-muted)]">License</dt>
              <dd class="font-mono text-xs text-[var(--ink-primary)]">{{ app.license }}</dd>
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
              <dd class="text-xs text-[var(--ink-primary)] text-right">{{ app.releaseNote || 'No published stable release yet' }}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section v-if="app.overview?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-4">
        <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Overview</h2>
        <p
          v-for="para in app.overview"
          :key="para"
          class="text-[15px] sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-[72ch]"
        >
          {{ para }}
        </p>
      </section>

      <section v-if="app.safetyGuarantees?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <div class="flex items-center gap-2.5">
          <ShieldCheck class="w-5 h-5 text-[var(--ink-brand)]" />
          <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Safety guarantees</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article
            v-for="item in app.safetyGuarantees"
            :key="item.title"
            class="rounded-2xl surface-card p-5 space-y-2"
          >
            <h3 class="text-base font-semibold text-[var(--ink-primary)]">{{ item.title }}</h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.description }}</p>
          </article>
        </div>
      </section>

      <section v-if="app.workflows?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Views &amp; workflows</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article
            v-for="flow in app.workflows"
            :key="flow.title"
            class="rounded-2xl surface-card p-5 space-y-2"
          >
            <h3 class="text-base font-semibold text-[var(--ink-primary)]">{{ flow.title }}</h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ flow.description }}</p>
          </article>
        </div>
      </section>

      <section v-if="app.gallery?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Interface screenshots</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure
            v-for="shot in app.gallery"
            :key="shot.src"
            class="rounded-2xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-surface)] flex flex-col"
          >
            <a
              :href="useAssetUrl(shot.src)"
              target="_blank"
              rel="noopener noreferrer"
              class="block bg-[#0b0f17] p-2 hover:opacity-95 transition-opacity"
            >
              <img
                :src="useAssetUrl(shot.src)"
                :alt="shot.alt"
                loading="lazy"
                decoding="async"
                class="w-full h-auto rounded-lg object-contain"
              >
            </a>
            <figcaption class="px-4 py-3 text-xs leading-relaxed text-[var(--ink-muted)] border-t border-[var(--border-subtle)] flex-1">
              {{ shot.caption }}
            </figcaption>
          </figure>
        </div>
      </section>

      <section v-if="app.architecture?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <div class="flex items-center gap-2.5">
          <Layers class="w-5 h-5 text-[var(--ink-brand)]" />
          <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Architecture</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article
            v-for="layer in app.architecture"
            :key="layer.layer"
            class="rounded-2xl surface-card p-5 space-y-2"
          >
            <p class="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-brand)]">{{ layer.layer }}</p>
            <h3 class="text-base font-semibold text-[var(--ink-primary)] font-mono">{{ layer.component }}</h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ layer.detail }}</p>
          </article>
        </div>
      </section>

      <section v-if="app.integrationNotes?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Ecosystem integration &amp; contracts</h2>
        <div class="rounded-2xl surface-card divide-y divide-[var(--border-subtle)]">
          <div
            v-for="note in app.integrationNotes"
            :key="note.label"
            class="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
          >
            <div class="sm:col-span-4 space-y-1">
              <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ note.label }}</p>
              <p class="font-mono text-xs text-[var(--ink-brand)] break-all">{{ note.value }}</p>
            </div>
            <p class="sm:col-span-8 text-sm leading-relaxed text-[var(--ink-secondary)]">{{ note.description }}</p>
          </div>
        </div>
      </section>

      <section v-if="app.buildCommands?.length" class="py-10 border-t border-[var(--border-subtle)] space-y-6">
        <div class="flex items-center gap-2.5">
          <Terminal class="w-5 h-5 text-[var(--ink-brand)]" />
          <h2 class="text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">Building from source &amp; testing</h2>
        </div>
        <div class="space-y-4">
          <div
            v-for="item in app.buildCommands"
            :key="item.label"
            class="rounded-xl surface-card overflow-hidden"
          >
            <p class="px-4 py-2 text-xs font-medium text-[var(--ink-muted)] border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              {{ item.label }}
            </p>
            <pre class="px-4 py-3 text-xs sm:text-[13px] font-mono text-[var(--ink-primary)] overflow-x-auto"><code>{{ item.command }}</code></pre>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
