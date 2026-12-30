<script setup lang="ts">
import { OFFICIAL_CONTACTS } from '~/data/catalog'

useSiteSeo({
  title: 'About Snigdha OS',
  description:
    'Background, mission, maintainer information, and authoritative sources for the Snigdha OS project.',
  path: '/about',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ],
})

const { group, projects } = useGitLabData()
</script>

<template>
  <div class="py-14 sm:py-20">
    <div class="site-container max-w-3xl">
      <UiBreadcrumbs :items="[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]" />

      <UiSectionHeader
        as="h1"
        kicker="About"
        title="Independent Linux engineering, built in the open."
        description="Snigdha OS is an independent, security-oriented, and performance-tuned Linux distribution project based on Arch Linux."
      />

      <div class="snigdha-prose mt-12 space-y-5">
        <p>
          The canonical engineering organization lives on GitLab at
          <a :href="OFFICIAL_CONTACTS.gitlabOrg" target="_blank" rel="noopener noreferrer">gitlab.com/SnigdhaOS</a>
          (group ID <code class="font-mono">{{ group.id }}</code>), coordinating {{ projects.length }} active repositories across {{ group.subgroupCount }} subgroups — spanning distributions, core system tooling, package catalogs, desktop themes, developer environments, shared Rust libraries, and testing infrastructure.
        </p>
        <p>
          Rather than treating an operating system as a collection of cosmetic tweaks, Snigdha OS separates its work into cohesive, verifiable repositories governed by the <strong>Snigdha OS Engineering Standards (SES)</strong>. Eclipse focuses on an approachable KDE Plasma 6 desktop experience, while Decentralize explores a privacy-first, amnesic, fail-closed live operating system model.
        </p>

        <h2>Author &amp; maintainer</h2>
        <p>
          Verified from the official edition repository documentation (<code class="font-mono">SnigdhaOS/distributions/decentralize/iso</code>), Snigdha OS is authored and maintained by <strong>{{ OFFICIAL_CONTACTS.maintainer }}</strong> (<a :href="`mailto:${OFFICIAL_CONTACTS.email}`">{{ OFFICIAL_CONTACTS.email }}</a>).
        </p>
        <p>
          Additional contributor credits are tracked transparently inside individual repository commit histories on GitLab. This website intentionally lists only maintainer details corroborated by authoritative project sources.
        </p>

        <h2>Design &amp; transparency principles</h2>
        <ul>
          <li><strong>No artificial claims:</strong> Every repository count, edition capability, and release status reflects verified public GitLab metadata.</li>
          <li><strong>Privacy by default:</strong> Zero third-party analytics, tracking scripts, advertising networks, or external font CDN requests.</li>
          <li><strong>Fail-closed publishing:</strong> Unreleased ISO builds are never represented as ready downloads.</li>
        </ul>
      </div>

      <div class="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-5 gap-y-3">
        <a :href="OFFICIAL_CONTACTS.gitlabOrg" target="_blank" rel="noopener noreferrer" class="btn-primary">
          Explore GitLab organization
        </a>
        <NuxtLink to="/contact" class="btn-quiet">
          Contact channels
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
