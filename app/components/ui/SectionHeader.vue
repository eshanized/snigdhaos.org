<script setup lang="ts">
withDefaults(
  defineProps<{
    kicker?: string
    title: string
    description?: string
    align?: 'left' | 'center'
    as?: 'h1' | 'h2'
  }>(),
  {
    kicker: undefined,
    description: undefined,
    align: 'left',
    as: 'h2',
  },
)
</script>

<template>
  <div :class="align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'">
    <p
      v-if="kicker"
      class="text-sm font-medium text-[var(--ink-brand)] mb-3"
    >
      {{ kicker }}
    </p>
    <component
      :is="as"
      class="font-semibold tracking-[-0.028em] text-[var(--ink-primary)] leading-[1.12]"
      :class="as === 'h1' ? 'text-4xl sm:text-5xl lg:text-[3.4rem]' : 'text-3xl sm:text-4xl'"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      class="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-[var(--ink-secondary)]"
    >
      {{ description }}
    </p>
  </div>
</template>
