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
  <div :class="align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'">
    <p
      v-if="kicker"
      class="text-[13px] font-medium text-[var(--ink-focus)] mb-2.5"
    >
      {{ kicker }}
    </p>
    <component
      :is="as"
      class="font-display text-[var(--ink-primary)] tracking-[0.005em] leading-[1.05]"
      :class="as === 'h1' ? 'text-[clamp(2.5rem,5.4vw,4.25rem)]' : 'text-[clamp(2rem,3.9vw,3rem)]'"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      class="mt-4 text-[0.96875rem] sm:text-[1.03125rem] leading-[1.65] text-[var(--ink-secondary)] max-w-[66ch]"
      :class="align === 'center' ? 'mx-auto' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
