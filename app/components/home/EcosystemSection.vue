<script setup lang="ts">
import { ENGINEERING_PILLARS } from '~/data/catalog'

const { releases, syncedAt } = useGitLabData()
const latestRelease = computed(() => releases.value[0] || null)

const layers = [
  { label: 'Arch Linux', detail: 'Rolling upstream packages & tooling' },
  { label: 'System core', detail: 'Dracut, OpenPGP keyring, DistroLab QA' },
  { label: 'Native tooling', detail: 'Rust backends isolated behind Polkit' },
  { label: 'Desktop layer', detail: 'KDE Plasma 6 or Sway on Wayland' },
]
</script>

<template>
  <section class="relative py-24 sm:py-32 border-b border-white/10 bg-[#070b14] text-[#eff2f8] overflow-hidden">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        :src="useAssetUrl('/artwork/brandmark-blueprint.webp')"
        alt=""
        loading="lazy"
        class="w-full h-full object-cover object-center opacity-[0.22]"
      >
      <div class="absolute inset-0 bg-gradient-to-b from-[#070b14]/92 via-[#070b14]/78 to-[#070b14]/94" />
    </div>

    <div class="site-container relative">
      <AnimationReveal>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div class="lg:col-span-7">
            <p class="text-[13px] font-medium text-[#8db3f6] mb-3">Engineering philosophy</p>
            <h2 class="font-display text-[2.4rem] sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-[-0.025em] text-[#eff2f8]">
              Architecture built to be audited.
            </h2>
          </div>
          <p class="lg:col-span-5 text-base leading-[1.68] text-[#a6b0c3] max-w-[46ch] lg:justify-self-end">
            Normative standards (SES), signed package profiles, and automated QEMU/KVM checks connect the base distribution directly to the desktop surface.
          </p>
        </div>
      </AnimationReveal>

      <!-- Restrained architectural stack diagram -->
      <AnimationReveal :delay="0.06">
        <div class="mb-16 border border-white/12 rounded-xl bg-[#070b14]/70 backdrop-blur-sm p-6 sm:p-8">
          <svg
            viewBox="0 0 1000 56"
            class="hidden md:block w-full h-14 mb-4 text-[#6495ed]"
            aria-hidden="true"
          >
            <line x1="125" y1="28" x2="875" y2="28" stroke="currentColor" stroke-opacity="0.32" stroke-width="1" />
            <circle cx="125" cy="28" r="5" fill="#6495ed" />
            <circle cx="375" cy="28" r="5" fill="#070b14" stroke="#6495ed" stroke-width="1.5" />
            <circle cx="625" cy="28" r="5" fill="#070b14" stroke="#6495ed" stroke-width="1.5" />
            <circle cx="875" cy="28" r="5" fill="#eff2f8" stroke="#6495ed" stroke-width="1.5" />
            <polygon points="248,24 256,28 248,32" fill="#6495ed" fill-opacity="0.65" />
            <polygon points="498,24 506,28 498,32" fill="#6495ed" fill-opacity="0.65" />
            <polygon points="748,24 756,28 748,32" fill="#6495ed" fill-opacity="0.65" />
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left md:text-center">
            <div v-for="layer in layers" :key="layer.label" class="border-l md:border-l-0 border-[#6495ed]/40 pl-4 md:pl-0">
              <p class="text-sm font-medium text-[#eff2f8]">{{ layer.label }}</p>
              <p class="text-xs text-[#92a0b8] mt-1 leading-relaxed">{{ layer.detail }}</p>
            </div>
          </div>
        </div>
      </AnimationReveal>

      <!-- Engineering foundations as clean hairline rows -->
      <div class="divide-y divide-white/10 border-t border-b border-white/10">
        <a
          v-for="pillar in ENGINEERING_PILLARS"
          :key="pillar.repoPath"
          :href="pillar.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline hover:bg-white/[0.03] px-2 -mx-2 transition-colors"
        >
          <h3 class="md:col-span-4 text-[15px] font-medium text-[#eff2f8] group-hover:text-[#8db3f6] transition-colors">
            {{ pillar.title }}
          </h3>
          <p class="md:col-span-5 text-sm text-[#9ca8bd] leading-relaxed">
            {{ pillar.summary }}
          </p>
          <span class="md:col-span-3 md:text-right font-mono text-xs text-[#79869d] truncate">
            {{ pillar.repoPath.replace('SnigdhaOS/', '') }}
          </span>
        </a>
      </div>

      <div class="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8894aa]">
        <p v-if="latestRelease">
          Latest verified release: <span class="font-mono text-[#eff2f8]">{{ latestRelease.name }} ({{ latestRelease.tagName }})</span> · synced {{ syncedAt.slice(0, 10) }}
        </p>
        <p v-else>
          Synced from public GitLab metadata on {{ syncedAt.slice(0, 10) }}.
        </p>
        <NuxtLink to="/projects" class="text-sm font-medium text-[#8db3f6] hover:underline underline-offset-4">
          Open project explorer
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
