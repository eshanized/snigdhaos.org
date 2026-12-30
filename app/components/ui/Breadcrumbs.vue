<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

defineProps<{
  items: Array<{ name: string; path: string }>
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="mb-6">
    <ol class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--ink-muted)]">
      <li v-for="(item, idx) in items" :key="item.path" class="inline-flex items-center gap-1.5">
        <NuxtLink
          v-if="idx < items.length - 1"
          :to="item.path"
          class="hover:text-[var(--ink-primary)] transition-colors"
        >
          {{ item.name }}
        </NuxtLink>
        <span v-else class="text-[var(--ink-primary)] font-medium" aria-current="page">
          {{ item.name }}
        </span>
        <ChevronRight v-if="idx < items.length - 1" class="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
      </li>
    </ol>
  </nav>
</template>
