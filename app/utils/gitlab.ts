export interface GitLabReleaseLink {
  id?: number
  name: string
  url: string
  directAssetUrl?: string
  linkType?: string
}

export interface GitLabRelease {
  tagName: string
  name: string
  releasedAt: string | null
  upcoming: boolean
  description: string
  commitShortId: string | null
  links: GitLabReleaseLink[]
  projectPath: string
  projectUrl: string
}

export interface GitLabProject {
  id: number
  name: string
  path: string
  pathWithNamespace: string
  namespace: string
  category: string
  description: string
  webUrl: string
  defaultBranch: string
  topics: string[]
  starCount: number
  forksCount: number
  openIssuesCount: number
  lastActivityAt: string
  createdAt: string
  archived: boolean
  technologies: string[]
  latestRelease: GitLabRelease | null
}

export interface GitLabDataset {
  syncedAt: string
  source: string
  group: {
    id: number
    name: string
    fullPath: string
    webUrl: string
    description: string
    avatarUrl: string | null
    subgroupCount: number
  }
  projects: GitLabProject[]
  releases: GitLabRelease[]
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return 'Undated'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return 'Undated'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d)
}

export function humanizeRepoName(path: string): string {
  const raw = path.split('/').pop() || path
  return raw
    .split(/[-_]/g)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export interface ProjectFilterState {
  query: string
  category: string
  technology: string
  sort: 'activity' | 'name' | 'stars'
}

export function filterAndSortProjects(
  projects: GitLabProject[],
  filters: ProjectFilterState,
): GitLabProject[] {
  const q = filters.query.trim().toLowerCase()
  const filtered = projects.filter((p) => {
    if (filters.category !== 'All' && p.category !== filters.category) return false
    if (filters.technology !== 'All' && !p.technologies.includes(filters.technology)) return false
    if (q) {
      const hay = `${p.name} ${p.pathWithNamespace} ${p.description} ${p.topics.join(' ')} ${p.technologies.join(' ')} ${p.category}`.toLowerCase()
      return hay.includes(q)
    }
    return true
  })

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'name') return a.pathWithNamespace.localeCompare(b.pathWithNamespace)
    if (filters.sort === 'stars') {
      if (b.starCount !== a.starCount) return b.starCount - a.starCount
      return b.lastActivityAt.localeCompare(a.lastActivityAt)
    }
    return b.lastActivityAt.localeCompare(a.lastActivityAt)
  })
}
