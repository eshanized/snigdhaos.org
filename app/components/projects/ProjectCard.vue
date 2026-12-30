<script setup lang="ts">
import { ArrowUpRight, Star } from 'lucide-vue-next'
import { formatShortDate, type GitLabProject } from '~/utils/gitlab'

defineProps<{
  project: GitLabProject
}>()
</script>

<template>
  <a
    :href="project.webUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="group rounded-2xl surface-card p-5 sm:p-6 flex flex-col justify-between hover:border-[var(--border-brand)] transition-colors"
  >
    <div>
      <div class="flex items-start justify-between gap-3 mb-2.5">
        <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-secondary)]">
          {{ project.category }}
        </span>
        <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] transition-colors shrink-0" aria-hidden="true" />
      </div>

      <h3 class="text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors break-words">
        {{ project.name }}
      </h3>
      <p class="font-mono text-[11px] text-[var(--ink-muted)] mt-0.5 break-all">
        {{ project.pathWithNamespace.replace('SnigdhaOS/', '') }}
      </p>

      <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
        {{ project.description || 'Active repository in the Snigdha OS GitLab organization. README or summary pending.' }}
      </p>

      <div v-if="project.technologies.length > 0" class="mt-4 flex flex-wrap gap-1.5">
        <span
          v-for="tech in project.technologies.slice(0, 4)"
          :key="tech"
          class="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--ink-muted)]"
        >
          {{ tech }}
        </span>
      </div>
    </div>

    <div class="mt-5 pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--ink-muted)]">
      <span>Updated {{ formatShortDate(project.lastActivityAt) }}</span>
      <span class="inline-flex items-center gap-1 tabular-nums">
        <Star class="w-3 h-3" aria-hidden="true" />
        {{ project.starCount }}
      </span>
    </div>
  </a>
</template>
