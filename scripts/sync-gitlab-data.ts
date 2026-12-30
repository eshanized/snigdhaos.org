import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'

const GROUP_PATH = 'SnigdhaOS'
const EXPECTED_GROUP_ID = 146917592
const API_BASE = 'https://gitlab.com/api/v4'
const OUT_PATH = resolve('app/data/gitlab.json')
const DELAY_MS = 350

const ReleaseLinkSchema = z.object({
  id: z.number().optional(),
  name: z.string(),
  url: z.string(),
  directAssetUrl: z.string().optional(),
  linkType: z.string().optional(),
})

const ReleaseSchema = z.object({
  tagName: z.string(),
  name: z.string(),
  releasedAt: z.string().nullable(),
  upcoming: z.boolean(),
  description: z.string(),
  commitShortId: z.string().nullable(),
  links: z.array(ReleaseLinkSchema),
  projectPath: z.string(),
  projectUrl: z.string(),
})

const ProjectSchema = z.object({
  id: z.number(),
  name: z.string(),
  path: z.string(),
  pathWithNamespace: z.string(),
  namespace: z.string(),
  category: z.string(),
  description: z.string(),
  webUrl: z.string(),
  defaultBranch: z.string(),
  topics: z.array(z.string()),
  starCount: z.number(),
  forksCount: z.number(),
  openIssuesCount: z.number(),
  lastActivityAt: z.string(),
  createdAt: z.string(),
  archived: z.boolean(),
  technologies: z.array(z.string()),
  latestRelease: ReleaseSchema.nullable(),
})

const GitLabDatasetSchema = z.object({
  syncedAt: z.string(),
  source: z.string(),
  group: z.object({
    id: z.number(),
    name: z.string(),
    fullPath: z.string(),
    webUrl: z.string(),
    description: z.string(),
    avatarUrl: z.string().nullable(),
    subgroupCount: z.number(),
  }),
  projects: z.array(ProjectSchema),
  releases: z.array(ReleaseSchema),
})

export type GitLabDataset = z.infer<typeof GitLabDatasetSchema>

const RELEASE_REPOS = [
  'SnigdhaOS/distributions/eclipse/iso',
  'SnigdhaOS/distributions/decentralize/iso',
  'SnigdhaOS/tools/distrolab',
  'SnigdhaOS/build-scripts/wsl-rootfs',
]

function sleep(ms: number) {
  return new Promise(res => setTimeout(res, ms))
}

async function fetchJson<T>(url: string, retries = 4): Promise<{ data: T; headers: Headers } | null> {
  for (let attempt = 0; attempt < retries; attempt++) {
    await sleep(DELAY_MS)
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'SnigdhaOS-Website-Sync/1.0 (+https://snigdhaos.org)',
          Accept: 'application/json',
        },
      })
      if (res.status === 429) {
        const retryAfter = Number(res.headers.get('retry-after') || 10)
        const waitMs = Math.min(Math.max(retryAfter, 2) * 1000, 30000)
        console.warn(`[sync-gitlab] 429 rate limited on ${url}, waiting ${waitMs}ms...`)
        await sleep(waitMs)
        continue
      }
      if (!res.ok) {
        console.warn(`[sync-gitlab] HTTP ${res.status} on ${url}`)
        return null
      }
      const data = (await res.json()) as T
      return { data, headers: res.headers }
    } catch (err) {
      console.warn(`[sync-gitlab] Attempt ${attempt + 1} failed for ${url}:`, err)
      await sleep(1500 * (attempt + 1))
    }
  }
  return null
}

async function fetchPaginated<T>(url: string): Promise<T[]> {
  const items: T[] = []
  let page = 1
  while (page <= 10) {
    const sep = url.includes('?') ? '&' : '?'
    const result = await fetchJson<T[]>(`${url}${sep}per_page=100&page=${page}`)
    if (!result || !Array.isArray(result.data) || result.data.length === 0) break
    items.push(...result.data)
    const next = result.headers.get('x-next-page')
    if (!next) break
    page = Number(next)
  }
  return items
}

export function deriveCategory(pathWithNamespace: string): string {
  const parts = pathWithNamespace.split('/')
  const top = parts[1] || 'other'
  const second = parts[2] || ''
  if (top === 'distributions') return 'Distributions'
  if (top === 'apps') return 'Applications'
  if (top === 'desktop' && second === 'themes') return 'Themes & Artwork'
  if (top === 'desktop' && second === 'assets') return 'Themes & Artwork'
  if (top === 'desktop' && second === 'configs') return 'Desktop Configs'
  if (top === 'desktop') return 'Desktop'
  if (top === 'developer-environment') return 'Developer Environment'
  if (top === 'system') return 'System Core'
  if (top === 'packages') return 'Packages'
  if (top === 'installer') return 'Installers'
  if (top === 'tools') return 'Tools'
  if (top === 'build-scripts') return 'Build Infrastructure'
  if (top === 'libraries') return 'Libraries'
  if (top === 'docs') return 'Documentation'
  if (top === 'reptilewm') return 'Window Management'
  return 'Ecosystem'
}

export function inferTechnologies(topics: string[], description: string, path: string): string[] {
  const haystack = `${topics.join(' ')} ${description} ${path}`.toLowerCase()
  const map: Array<[string, RegExp]> = [
    ['Rust', /\brust\b|\blibrust\b|\bcargo\b/],
    ['Qt 6 / QML', /\bqt\s?6\b|\bqml\b|\bplasma\s?6\b|\bkirigami\b/],
    ['Tauri', /\btauri\b/],
    ['GTK 4', /\bgtk\s?4\b|\bgtk\b/],
    ['C++', /\bc\+\+|\bcxx\b|\bcpp\b|\bkdecoration/],
    ['C', /\bmeson\b|\bpacman\b/],
    ['Python', /\bpython\b|\bpyqt/],
    ['Shell', /\bbash\b|\bzsh\b|\bposix\b|\bshell\b/],
    ['Arch Linux', /\barch\s?linux\b|\barchiso\b|\balpm\b|\bpkgbuild\b/],
    ['Wayland', /\bwayland\b|\bkwin\b|\bsway\b/],
    ['Next.js / React', /\bnextjs\b|\breact\b/],
    ['TypeScript', /\btypescript\b/],
    ['MDX', /\bmdx\b/],
    ['QEMU / KVM', /\bqemu\b|\bkvm\b/],
  ]
  const found: string[] = []
  for (const [label, re] of map) {
    if (re.test(haystack) && !found.includes(label)) found.push(label)
  }
  return found.slice(0, 5)
}

interface RawGroup {
  id: number
  name: string
  full_path: string
  web_url: string
  description?: string | null
  avatar_url?: string | null
}

interface RawProject {
  id: number
  name: string
  path: string
  path_with_namespace: string
  namespace?: { full_path?: string }
  description?: string | null
  web_url: string
  default_branch?: string | null
  topics?: string[]
  star_count?: number
  forks_count?: number
  open_issues_count?: number
  last_activity_at: string
  created_at: string
  archived?: boolean
}

interface RawRelease {
  tag_name: string
  name?: string | null
  released_at?: string | null
  upcoming_release?: boolean
  description?: string | null
  commit?: { short_id?: string | null }
  assets?: {
    links?: Array<{
      id?: number
      name: string
      url: string
      direct_asset_url?: string
      link_type?: string
    }>
  }
}

async function main() {
  console.log(`[sync-gitlab] Fetching group metadata for ${GROUP_PATH}...`)
  const groupRes = await fetchJson<RawGroup>(`${API_BASE}/groups/${encodeURIComponent(GROUP_PATH)}`)

  if (!groupRes) {
    if (existsSync(OUT_PATH)) {
      console.warn('[sync-gitlab] GitLab unavailable. Preserving existing dataset at', OUT_PATH)
      return
    }
    throw new Error('Failed to fetch GitLab group and no fallback dataset exists.')
  }

  const group = groupRes.data
  if (group.id !== EXPECTED_GROUP_ID) {
    console.warn(`[sync-gitlab] Note: resolved group id ${group.id} differs from expected ${EXPECTED_GROUP_ID}`)
  }

  const [subgroups, rawProjects] = await Promise.all([
    fetchPaginated<RawGroup>(`${API_BASE}/groups/${group.id}/descendant_groups`),
    fetchPaginated<RawProject>(
      `${API_BASE}/groups/${group.id}/projects?include_subgroups=true&archived=false&order_by=last_activity_at&sort=desc`,
    ),
  ])

  const cleanSubgroups = subgroups.filter(sg => !sg.full_path.includes('deletion_scheduled'))
  const cleanProjects = rawProjects.filter(p => !p.path_with_namespace.includes('deletion_scheduled'))

  if (cleanProjects.length === 0 && existsSync(OUT_PATH)) {
    console.warn('[sync-gitlab] Received zero projects (possible rate limit). Preserving existing dataset.')
    return
  }

  const allReleases: z.infer<typeof ReleaseSchema>[] = []
  const latestByProject = new Map<string, z.infer<typeof ReleaseSchema>>()

  for (const repoPath of RELEASE_REPOS) {
    const project = cleanProjects.find(p => p.path_with_namespace === repoPath)
    if (!project) continue
    const relRes = await fetchJson<RawRelease[]>(`${API_BASE}/projects/${project.id}/releases?per_page=10`)
    if (!relRes || !Array.isArray(relRes.data)) continue
    for (const r of relRes.data) {
      const normalized = {
        tagName: r.tag_name,
        name: r.name || r.tag_name,
        releasedAt: r.released_at ?? null,
        upcoming: Boolean(r.upcoming_release),
        description: (r.description || '').slice(0, 4000),
        commitShortId: r.commit?.short_id ?? null,
        links: (r.assets?.links || []).map(l => ({
          id: l.id,
          name: l.name,
          url: l.url,
          directAssetUrl: l.direct_asset_url,
          linkType: l.link_type,
        })),
        projectPath: project.path_with_namespace,
        projectUrl: project.web_url,
      }
      allReleases.push(normalized)
      if (!latestByProject.has(project.path_with_namespace)) {
        latestByProject.set(project.path_with_namespace, normalized)
      }
    }
  }

  // Merge existing cached releases if a release query got rate-limited
  if (allReleases.length === 0 && existsSync(OUT_PATH)) {
    try {
      const existing = JSON.parse(await readFile(OUT_PATH, 'utf8'))
      if (Array.isArray(existing.releases)) {
        for (const r of existing.releases) {
          allReleases.push(r)
          if (!latestByProject.has(r.projectPath)) {
            latestByProject.set(r.projectPath, r)
          }
        }
      }
    } catch {
      // ignore invalid previous cache
    }
  }

  const dataset: GitLabDataset = {
    syncedAt: new Date().toISOString(),
    source: `${API_BASE}/groups/${group.id}`,
    group: {
      id: group.id,
      name: group.name,
      fullPath: group.full_path,
      webUrl: group.web_url,
      description: group.description || '',
      avatarUrl: group.avatar_url ?? null,
      subgroupCount: cleanSubgroups.length,
    },
    projects: cleanProjects.map((p) => {
      const topics = p.topics || []
      const description = (p.description || '').trim()
      return {
        id: p.id,
        name: p.name,
        path: p.path,
        pathWithNamespace: p.path_with_namespace,
        namespace: p.namespace?.full_path || p.path_with_namespace.split('/').slice(0, -1).join('/'),
        category: deriveCategory(p.path_with_namespace),
        description,
        webUrl: p.web_url,
        defaultBranch: p.default_branch || 'master',
        topics,
        starCount: p.star_count ?? 0,
        forksCount: p.forks_count ?? 0,
        openIssuesCount: p.open_issues_count ?? 0,
        lastActivityAt: p.last_activity_at,
        createdAt: p.created_at,
        archived: Boolean(p.archived),
        technologies: inferTechnologies(topics, description, p.path_with_namespace),
        latestRelease: latestByProject.get(p.path_with_namespace) ?? null,
      }
    }),
    releases: allReleases,
  }

  const validated = GitLabDatasetSchema.parse(dataset)
  await mkdir(dirname(OUT_PATH), { recursive: true })
  await writeFile(OUT_PATH, JSON.stringify(validated, null, 2) + '\n', 'utf8')
  console.log(
    `[sync-gitlab] Wrote ${validated.projects.length} projects and ${validated.releases.length} releases to ${OUT_PATH}`,
  )
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error('[sync-gitlab] Fatal error:', err)
    process.exit(1)
  })
}
