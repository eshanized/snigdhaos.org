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

const toneColor = computed(() => {
  switch (meta.value.tone) {
    case 'ok':
      return 'var(--status-ok)'
    case 'warn':
      return 'var(--status-warn)'
    case 'risk':
      return 'var(--status-risk)'
    default:
      return 'var(--status-dev)'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center gap-2 font-medium whitespace-nowrap text-[var(--ink-secondary)]"
    :class="compact ? 'text-xs' : 'text-[13px]'"
    :title="meta.description"
  >
    <span class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ backgroundColor: toneColor }" aria-hidden="true" />
    <span>{{ label || (compact ? meta.shortLabel : meta.label) }}</span>
  </span>
</template>
