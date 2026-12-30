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

const toneStyle = computed(() => {
  switch (meta.value.tone) {
    case 'ok':
      return { dot: 'var(--status-ok)', bg: 'var(--status-ok-bg)', fg: 'var(--status-ok)' }
    case 'warn':
      return { dot: 'var(--status-warn)', bg: 'var(--status-warn-bg)', fg: 'var(--status-warn)' }
    case 'risk':
      return { dot: 'var(--status-risk)', bg: 'var(--status-risk-bg)', fg: 'var(--status-risk)' }
    default:
      return { dot: 'var(--status-dev)', bg: 'var(--status-dev-bg)', fg: 'var(--status-dev)' }
  }
})
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-[4px] font-medium whitespace-nowrap border border-transparent"
    :class="compact ? 'px-2 py-0.5 text-[11.5px]' : 'px-2.5 py-1 text-[12.5px]'"
    :style="{ backgroundColor: toneStyle.bg, color: toneStyle.fg }"
    :title="meta.description"
  >
    <span class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ backgroundColor: toneStyle.dot }" aria-hidden="true" />
    <span>{{ label || (compact ? meta.shortLabel : meta.label) }}</span>
  </span>
</template>
