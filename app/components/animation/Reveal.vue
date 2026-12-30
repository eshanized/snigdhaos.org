<script setup lang="ts">
import { Motion } from 'motion-v'

withDefaults(
  defineProps<{
    delay?: number
    duration?: number
    y?: number
    once?: boolean
  }>(),
  {
    delay: 0,
    duration: 0.55,
    y: 16,
    once: true,
  },
)
</script>

<template>
  <Motion
    :initial="{ opacity: 0, y }"
    :while-in-view="{ opacity: 1, y: 0 }"
    :in-view-options="{ once, amount: 0.16 }"
    :transition="{ duration, delay, ease: [0.22, 1, 0.36, 1] }"
  >
    <slot />
  </Motion>
</template>
