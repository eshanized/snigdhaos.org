import rawData from '~/data/gitlab.json'
import type { GitLabDataset, GitLabProject } from '~/utils/gitlab'

export function useGitLabData() {
  const dataset = rawData as GitLabDataset

  const projects = computed<GitLabProject[]>(() => dataset.projects)
  const releases = computed(() => dataset.releases)
  const group = computed(() => dataset.group)
  const syncedAt = computed(() => dataset.syncedAt)

  const categories = computed<string[]>(() => {
    const counts = new Map<string, number>()
    for (const p of dataset.projects) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1)
    }
    return ['All', ...Array.from(counts.keys()).sort((a, b) => a.localeCompare(b))]
  })

  const categoryCounts = computed<Record<string, number>>(() => {
    const out: Record<string, number> = { All: dataset.projects.length }
    for (const p of dataset.projects) {
      out[p.category] = (out[p.category] || 0) + 1
    }
    return out
  })

  const technologies = computed<string[]>(() => {
    const set = new Set<string>()
    for (const p of dataset.projects) {
      for (const t of p.technologies) set.add(t)
    }
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))]
  })

  const recentlyActive = computed(() =>
    [...dataset.projects]
      .sort((a, b) => b.lastActivityAt.localeCompare(a.lastActivityAt))
      .slice(0, 6),
  )

  function findProjectByPath(path: string): GitLabProject | undefined {
    return dataset.projects.find(p => p.pathWithNamespace === path)
  }

  return {
    dataset,
    group,
    projects,
    releases,
    syncedAt,
    categories,
    categoryCounts,
    technologies,
    recentlyActive,
    findProjectByPath,
  }
}
