<script setup lang="ts">
import { Motion } from 'motion-v'

withDefaults(
  defineProps<{
    delay?: number
    stagger?: number
  }>(),
  {
    delay: 0,
    stagger: 0.06,
  },
)
</script>

<template>
  <Motion
    :initial="{ opacity: 0 }"
    :while-in-view="{ opacity: 1 }"
    :in-view-options="{ once: true, amount: 0.12 }"
    :transition="{ staggerChildren: stagger, delayChildren: delay }"
  >
    <slot />
  </Motion>
</template>
