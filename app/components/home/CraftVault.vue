<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { CRAFT_VAULT } from '~/data/catalog'

const activeIdx = ref<number | null>(null)
const activeArt = computed(() => (activeIdx.value !== null ? CRAFT_VAULT[activeIdx.value] ?? null : null))

function step(delta: number) {
  if (activeIdx.value === null) return
  activeIdx.value = (activeIdx.value + delta + CRAFT_VAULT.length) % CRAFT_VAULT.length
}

function onKeydown(e: KeyboardEvent) {
  if (activeIdx.value === null) return
  if (e.key === 'Escape') activeIdx.value = null
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section class="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
    <div class="site-container">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <UiSectionHeader
          kicker="desktop/assets"
          title="8K visual assets rendered in C++ and OpenMP."
          description="Instead of stock imagery, Snigdha OS ships bespoke 7680×4320 Brandmark, Abstract, and Nature series — most rendered directly with analytical SDF raytracers and Cauchy dispersion shaders."
        />
        <NuxtLink to="/desktop" class="btn-outline shrink-0 self-start lg:self-auto">
          See artwork in Plasma 6
        </NuxtLink>
      </div>

      <!-- Balanced 2 + 3 + 3 native 16:9 Craft Grid (zero cropping, aligned baselines) -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
        <button
          v-for="(art, idx) in CRAFT_VAULT"
          :key="art.id"
          type="button"
          class="group text-left border border-[var(--border-subtle)] hover:border-[var(--focus)] bg-[var(--bg-surface)] rounded-[6px] overflow-hidden transition-colors cursor-pointer flex flex-col"
          :class="idx < 2 ? 'md:col-span-6' : 'md:col-span-4'"
          @click="activeIdx = idx"
        >
          <div class="w-full aspect-[16/9] overflow-hidden bg-[#080b10] border-b border-[var(--border-subtle)]">
            <img
              :src="useAssetUrl(art.src)"
              :alt="`${art.title} — ${art.concept}`"
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            >
          </div>
          <div class="p-3.5 flex-1 flex flex-col justify-between gap-1.5">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="text-[13.5px] font-medium text-[var(--ink-primary)] truncate">{{ art.title }}</h3>
              <span class="font-mono text-[10.5px] text-[var(--ink-muted)] shrink-0">{{ art.collection }}</span>
            </div>
            <p class="text-[12px] leading-snug text-[var(--ink-secondary)] line-clamp-2">{{ art.method }}</p>
          </div>
        </button>
      </div>

      <!-- Lightbox Modal -->
      <Teleport to="body">
        <AnimatePresence>
          <div
            v-if="activeArt"
            class="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            :aria-label="activeArt.title"
          >
            <Motion
              :initial="{ opacity: 0 }"
              :animate="{ opacity: 1 }"
              :exit="{ opacity: 0 }"
              class="absolute inset-0 bg-black/84 backdrop-blur-sm"
              @click="activeIdx = null"
            />
            <Motion
              :initial="{ opacity: 0, scale: 0.97 }"
              :animate="{ opacity: 1, scale: 1 }"
              :exit="{ opacity: 0, scale: 0.97 }"
              :transition="{ duration: 0.18 }"
              class="relative z-10 w-full max-w-5xl rounded-[8px] border border-white/15 bg-[#0d1119] overflow-hidden shadow-2xl"
            >
              <div class="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/10">
                <div class="min-w-0">
                  <h3 class="text-sm font-medium text-[#edf1f9] truncate">{{ activeArt.title }}</h3>
                  <p class="font-mono text-[11px] text-[#72dad0] truncate">{{ activeArt.method }}</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    class="w-8 h-8 rounded-[4px] border border-white/15 text-[#edf1f9] hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                    aria-label="Previous artwork"
                    @click="step(-1)"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    class="w-8 h-8 rounded-[4px] border border-white/15 text-[#edf1f9] hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                    aria-label="Next artwork"
                    @click="step(1)"
                  >
                    <ChevronRight class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    class="w-8 h-8 rounded-[4px] border border-white/15 text-[#edf1f9] hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                    aria-label="Close preview"
                    @click="activeIdx = null"
                  >
                    <X class="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div class="bg-[#080b10]">
                <img
                  :src="useAssetUrl(activeArt.src)"
                  :alt="activeArt.title"
                  width="1600"
                  height="900"
                  class="w-full max-h-[70vh] object-contain mx-auto"
                >
              </div>
              <div class="px-5 py-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#a4b2c8]">
                <p>{{ activeArt.concept }}</p>
                <a
                  :href="activeArt.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 font-mono text-[#8db3f6] hover:underline shrink-0"
                >
                  <span>8K master repo</span>
                  <ArrowUpRight class="w-3.5 h-3.5" />
                </a>
              </div>
            </Motion>
          </div>
        </AnimatePresence>
      </Teleport>
    </div>
  </section>
</template>
