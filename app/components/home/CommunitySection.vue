<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { OFFICIAL_CONTACTS } from '~/data/catalog'
</script>

<template>
  <section class="pt-20 sm:pt-24">
    <div class="site-container">
      <AnimationReveal>
        <div class="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-xl space-y-3">
            <p class="text-sm font-medium text-[var(--ink-brand)]">Open-source community</p>
            <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
              Built in the open on GitLab.
            </h2>
            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              Inspect the source, file bugs, review architecture proposals, or contribute to packages, themes, and documentation under the Snigdha OS Engineering Standards.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
              :href="OFFICIAL_CONTACTS.gitlabOrg"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
            >
              <span>Visit GitLab</span>
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </a>
            <NuxtLink
              to="/community"
              class="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
            >
              <span>How to contribute</span>
              <ArrowRight class="w-4 h-4" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
      </AnimationReveal>
    </div>
  </section>
</template>
