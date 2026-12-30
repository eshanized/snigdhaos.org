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
    class="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between hover:border-[var(--border-brand)] transition-colors"
  >
    <div>
      <div class="flex items-start justify-between gap-3 mb-2">
        <span class="text-xs font-medium text-[var(--ink-brand)]">
          {{ project.category }}
        </span>
        <ArrowUpRight class="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink-brand)] transition-colors shrink-0" aria-hidden="true" />
      </div>

      <h3 class="text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-brand)] transition-colors break-words">
        {{ project.name }}
      </h3>
      <p class="font-mono text-[11px] text-[var(--ink-muted)] mt-0.5 break-all">
        {{ project.pathWithNamespace.replace('SnigdhaOS/', '') }}
      </p>

      <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
        {{ project.description || 'Active repository in the Snigdha OS GitLab organization. README or summary pending.' }}
      </p>

      <p v-if="project.technologies.length > 0" class="mt-4 font-mono text-[11px] text-[var(--ink-muted)]">
        {{ project.technologies.slice(0, 4).join(' · ') }}
      </p>
    </div>

    <div class="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--ink-muted)]">
      <span>Updated {{ formatShortDate(project.lastActivityAt) }}</span>
      <span class="inline-flex items-center gap-1 tabular-nums">
        <Star class="w-3 h-3" aria-hidden="true" />
        {{ project.starCount }}
      </span>
    </div>
  </a>
</template>
