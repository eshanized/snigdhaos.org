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
      class="text-[13px] font-medium text-[var(--ink-brand)] mb-3"
    >
      {{ kicker }}
    </p>
    <component
      :is="as"
      class="font-display text-[var(--ink-primary)] tracking-[-0.032em] leading-[1.06] text-balance"
      :class="as === 'h1' ? 'text-[clamp(2.5rem,5.4vw,4.25rem)]' : 'text-[clamp(2rem,4vw,3.15rem)]'"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      class="mt-4 text-[1rem] sm:text-[1.0625rem] leading-[1.65] text-[var(--ink-secondary)] max-w-[60ch] text-balance"
      :class="align === 'center' ? 'mx-auto' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
