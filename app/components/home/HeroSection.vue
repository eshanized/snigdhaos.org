<script setup lang="ts">
import { Motion } from 'motion-v'
import { ArrowRight, Compass } from 'lucide-vue-next'

const { group, projects } = useGitLabData()
</script>

<template>
  <section class="relative pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-x-clip border-b border-[var(--border-subtle)]">
    <div class="absolute inset-0 subtle-dot-grid opacity-55 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
    <div class="site-container relative">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div class="lg:col-span-6 space-y-6">
          <Motion
            :initial="{ opacity: 0, y: 12 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }"
            class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--ink-secondary)]"
          >
            <UiBrandMark :size="16" :show-plate="false" animate />
            <span>Independent Arch Linux engineering</span>
          </Motion>

          <Motion
            as="h1"
            :initial="{ opacity: 0, y: 16 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }"
            class="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.032em] leading-[1.06] text-[var(--ink-primary)]"
          >
            A more thoughtful way to experience Linux.
          </Motion>

          <Motion
            as="p"
            :initial="{ opacity: 0, y: 16 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }"
            class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-[54ch]"
          >
            An independently engineered Arch Linux operating system, bringing together a refined desktop experience, focused system tools, and a growing open-source ecosystem.
          </Motion>

          <Motion
            :initial="{ opacity: 0, y: 14 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }"
            class="flex flex-wrap items-center gap-3 pt-2"
          >
            <NuxtLink
              to="/discover"
              class="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
            >
              <span>Explore Snigdha OS</span>
              <ArrowRight class="w-4 h-4" aria-hidden="true" />
            </NuxtLink>
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
            >
              <Compass class="w-4 h-4 text-[var(--ink-brand)]" aria-hidden="true" />
              <span>Discover the ecosystem</span>
            </NuxtLink>
          </Motion>

          <Motion
            :initial="{ opacity: 0 }"
            :animate="{ opacity: 1 }"
            :transition="{ duration: 0.5, delay: 0.32 }"
            class="pt-4 grid grid-cols-3 gap-6 max-w-md border-t border-[var(--border-subtle)]"
          >
            <div>
              <p class="font-mono text-lg font-semibold text-[var(--ink-primary)] tabular-nums">
                {{ projects.length }}
              </p>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">Active GitLab repos</p>
            </div>
            <div>
              <p class="font-mono text-lg font-semibold text-[var(--ink-primary)] tabular-nums">
                {{ group.subgroupCount }}
              </p>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">Subgroups</p>
            </div>
            <div>
              <p class="font-mono text-lg font-semibold text-[var(--ink-primary)]">
                x86_64
              </p>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">Arch Linux base</p>
            </div>
          </Motion>
        </div>

        <Motion
          class="lg:col-span-6"
          :initial="{ opacity: 0, y: 20 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }"
        >
          <HomeDesktopPreview initial-slide="dark" />
        </Motion>
      </div>
    </div>
  </section>
</template>
