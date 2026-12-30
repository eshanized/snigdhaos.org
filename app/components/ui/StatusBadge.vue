<script setup lang="ts">
import { MATURITY_META, type MaturityStatus } from '~/data/catalog'

const props = withDefaults(
  defineProps<{
    status: MaturityStatus
    compact?: boolean
    label?: string
  }>(),
  {
    compact: false,
    label: undefined,
  },
)

const meta = computed(() => MATURITY_META[props.status])

const toneClasses = computed(() => {
  switch (meta.value.tone) {
    case 'ok':
      return 'bg-[var(--status-ok-bg)] text-[var(--status-ok)] border-[var(--status-ok)]/25'
    case 'warn':
      return 'bg-[var(--status-warn-bg)] text-[var(--status-warn)] border-[var(--status-warn)]/25'
    case 'risk':
      return 'bg-[var(--status-risk-bg)] text-[var(--status-risk)] border-[var(--status-risk)]/25'
    default:
      return 'bg-[var(--status-dev-bg)] text-[var(--status-dev)] border-[var(--status-dev)]/25'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap"
    :class="[toneClasses, compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs']"
    :title="meta.description"
  >
    <span class="w-1.5 h-1.5 rounded-full bg-current shrink-0" aria-hidden="true" />
    <span>{{ label || (compact ? meta.shortLabel : meta.label) }}</span>
  </span>
</template>
