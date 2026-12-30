<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { Download, ExternalLink, X } from 'lucide-vue-next'
import { NAV_LINKS, OFFICIAL_CONTACTS } from '~/data/catalog'

const open = defineModel<boolean>('open', { default: false })
const route = useRoute()

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function close() {
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

watch(open, (val) => {
  if (import.meta.client) {
    document.body.style.overflow = val ? 'hidden' : ''
  }
})
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <div v-if="open" id="mobile-nav-drawer" class="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <Motion
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.2 }"
          class="absolute inset-0 bg-black/55 backdrop-blur-sm"
          @click="close"
        />
        <Motion
          :initial="{ x: '100%' }"
          :animate="{ x: 0 }"
          :exit="{ x: '100%' }"
          :transition="{ type: 'spring', stiffness: 360, damping: 34 }"
          class="absolute right-0 top-0 bottom-0 w-[min(320px,88vw)] bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] flex flex-col shadow-2xl"
        >
          <div class="flex items-center justify-between h-16 px-5 border-b border-[var(--border-subtle)]">
            <span class="inline-flex items-center gap-2 font-semibold text-sm text-[var(--ink-primary)]">
              <UiBrandMark :size="24" :show-plate="false" />
              Snigdha OS
            </span>
            <button
              type="button"
              class="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label="Close navigation menu"
              @click="close"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <nav class="flex-1 overflow-y-auto px-4 py-5 space-y-1" aria-label="Mobile navigation">
            <NuxtLink
              v-for="link in NAV_LINKS"
              :key="link.to"
              :to="link.to"
              class="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors"
              :class="
                isActive(link.to)
                  ? 'bg-[var(--accent-soft)] text-[var(--ink-brand)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              "
              @click="close"
            >
              <span>{{ link.label }}</span>
            </NuxtLink>

            <div class="pt-4 mt-4 border-t border-[var(--border-subtle)] space-y-1">
              <NuxtLink
                to="/journal"
                class="block px-3.5 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                Journal
              </NuxtLink>
              <NuxtLink
                to="/about"
                class="block px-3.5 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                About
              </NuxtLink>
              <NuxtLink
                to="/contact"
                class="block px-3.5 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                Contact
              </NuxtLink>
            </div>
          </nav>

          <div class="p-4 border-t border-[var(--border-subtle)] space-y-2.5">
            <NuxtLink
              to="/downloads"
              class="w-full inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-[var(--accent-btn-ink)] text-sm font-medium transition-colors"
              @click="close"
            >
              <Download class="w-4 h-4" />
              Explore releases
            </NuxtLink>
            <a
              :href="OFFICIAL_CONTACTS.gitlabOrg"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 h-10 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-sm font-medium text-[var(--ink-primary)] transition-colors"
            >
              <span>GitLab organization</span>
              <ExternalLink class="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </Motion>
      </div>
    </AnimatePresence>
  </Teleport>
</template>
