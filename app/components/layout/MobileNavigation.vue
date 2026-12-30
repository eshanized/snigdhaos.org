<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { ExternalLink, X } from 'lucide-vue-next'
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
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="close"
        />
        <Motion
          :initial="{ x: '100%' }"
          :animate="{ x: 0 }"
          :exit="{ x: '100%' }"
          :transition="{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }"
          class="absolute right-0 top-0 bottom-0 w-[min(320px,88vw)] bg-[var(--bg-surface)] border-l border-[var(--border-strong)] flex flex-col"
        >
          <div class="flex items-center justify-between h-16 px-6 border-b border-[var(--border-subtle)]">
            <span class="inline-flex items-center gap-2 font-medium text-[15px] text-[var(--ink-primary)]">
              <UiBrandMark :size="22" />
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

          <nav class="flex-1 overflow-y-auto px-4 py-6 space-y-1" aria-label="Mobile navigation">
            <NuxtLink
              v-for="link in NAV_LINKS"
              :key="link.to"
              :to="link.to"
              class="flex items-center justify-between px-3 py-2.5 rounded-[4px] text-[14.5px] transition-colors"
              :class="
                isActive(link.to)
                  ? 'bg-[var(--focus-soft)] text-[var(--ink-focus)] font-medium'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              "
              @click="close"
            >
              <span>{{ link.label }}</span>
            </NuxtLink>

            <div class="pt-5 mt-5 border-t border-[var(--border-subtle)] space-y-1">
              <NuxtLink
                to="/journal"
                class="block px-3 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                Journal
              </NuxtLink>
              <NuxtLink
                to="/about"
                class="block px-3 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                About
              </NuxtLink>
              <NuxtLink
                to="/contact"
                class="block px-3 py-2 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                @click="close"
              >
                Contact
              </NuxtLink>
            </div>
          </nav>

          <div class="p-4 border-t border-[var(--border-subtle)]">
            <a
              :href="OFFICIAL_CONTACTS.gitlabOrg"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full btn-primary"
            >
              <span>Visit GitLab</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </Motion>
      </div>
    </AnimatePresence>
  </Teleport>
</template>
