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
      class="text-[13px] font-medium text-[var(--ink-brand)] mb-3"
    >
      {{ kicker }}
    </p>
    <component
      :is="as"
      class="font-display text-[var(--ink-primary)] tracking-[-0.025em] leading-[1.06]"
      :class="as === 'h1' ? 'text-[2.85rem] sm:text-6xl lg:text-[4.25rem]' : 'text-[2.35rem] sm:text-5xl'"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      class="mt-5 text-base sm:text-[1.0625rem] leading-[1.68] text-[var(--ink-secondary)] max-w-[60ch]"
      :class="align === 'center' ? 'mx-auto' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
