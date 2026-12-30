<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    delay?: number
    duration?: number
    y?: number
    once?: boolean
  }>(),
  {
    delay: 0,
    duration: 0.55,
    y: 12,
    once: true,
  },
)

const el = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const node = el.value
  if (!node) {
    visible.value = true
    return
  }

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  const rect = node.getBoundingClientRect()
  if (rect.top < window.innerHeight + 60) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 40) {
          visible.value = true
          if (props.once && observer) {
            observer.disconnect()
            observer = null
          }
        }
      }
    },
    { threshold: 0.01, rootMargin: '0px 0px 120px 0px' },
  )
  observer.observe(node)
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <div
    ref="el"
    class="reveal-block"
    :class="{ 'is-visible': visible }"
    :style="{
      '--reveal-y': `${y}px`,
      '--reveal-dur': `${Math.round(duration * 1000)}ms`,
      '--reveal-delay': `${Math.round(delay * 1000)}ms`,
    }"
  >
    <slot />
  </div>
</template>

<style scoped>
.reveal-block {
  opacity: 0;
  transform: translate3d(0, var(--reveal-y, 12px), 0);
  transition:
    opacity var(--reveal-dur, 550ms) cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms),
    transform var(--reveal-dur, 550ms) cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms);
}
.reveal-block.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
@media (prefers-reduced-motion: reduce) {
  .reveal-block {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
