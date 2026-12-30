<script setup lang="ts">
useSiteSeo({
  title: 'Snigdha OS — A more thoughtful way to experience Linux',
  description:
    'An independently engineered Arch Linux operating system, bringing together a refined KDE Plasma 6 desktop, focused native system tools, and a growing open-source ecosystem.',
  path: '/',
})

const principles = [
  {
    title: 'Arch Linux foundation',
    description: 'Rolling-release currency, transparent packaging, and direct alignment with upstream Arch Linux tooling and conventions.',
  },
  {
    title: 'Performance and clarity',
    description: 'Lean runtime defaults, Wayland-first desktops, and predictable system behavior across modern x86_64 hardware.',
  },
  {
    title: 'First-party system tools',
    description: 'Native utilities built primarily in Rust with Qt 6 / QML or Tauri, delegating privileged actions cleanly through PolicyKit.',
  },
  {
    title: 'Open engineering process',
    description: 'Every repository, package profile, standard, and release gate is developed transparently on GitLab.',
  },
]
</script>

<template>
  <div>
    <HomeHeroSection />

    <!-- Section B — Introduction -->
    <section class="py-20 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div class="site-container">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <AnimationReveal class="lg:col-span-5">
            <UiSectionHeader
              kicker="Why Snigdha OS"
              title="Thoughtful engineering over noisy customization"
              description="Snigdha OS aims to combine the flexibility and transparency of Arch Linux with cohesive desktop design, maintainable tooling, and explicit security boundaries."
            />
          </AnimationReveal>

          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            <AnimationReveal
              v-for="(item, idx) in principles"
              :key="item.title"
              :delay="idx * 0.05"
              class="pt-4 border-t border-[var(--border-subtle)]"
            >
              <h3 class="text-base font-semibold text-[var(--ink-primary)] mb-2">{{ item.title }}</h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.description }}</p>
            </AnimationReveal>
          </div>
        </div>
      </div>
    </section>

    <HomeEditionShowcase />
    <HomeDesktopShowcase />
    <HomeApplicationShowcase />
    <HomeEcosystemSection />
    <HomeCommunitySection />
  </div>
</template>
