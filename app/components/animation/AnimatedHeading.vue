<script setup lang="ts">
import { Motion } from 'motion-v'

withDefaults(
  defineProps<{
    as?: 'h1' | 'h2' | 'h3'
    delay?: number
  }>(),
  {
    as: 'h2',
    delay: 0,
  },
)
</script>

<template>
  <Motion
    :as="as"
    :initial="{ opacity: 0, y: 14 }"
    :while-in-view="{ opacity: 1, y: 0 }"
    :in-view-options="{ once: true, amount: 0.25 }"
    :transition="{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }"
  >
    <slot />
  </Motion>
</template>
