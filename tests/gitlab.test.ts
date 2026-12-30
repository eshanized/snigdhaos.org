import { describe, expect, it } from 'vitest'
import { filterAndSortProjects, formatShortDate, humanizeRepoName, type GitLabProject } from '../app/utils/gitlab'

const sampleProjects: GitLabProject[] = [
  {
    id: 1,
    name: 'atlas',
    path: 'atlas',
    pathWithNamespace: 'SnigdhaOS/apps/system-tools/atlas',
    namespace: 'SnigdhaOS/apps/system-tools',
    category: 'Applications',
    description: 'Kernel and boot management center using Rust and Qt 6.',
    webUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/atlas',
    defaultBranch: 'master',
    topics: ['rust', 'qt6'],
    starCount: 2,
    forksCount: 0,
    openIssuesCount: 0,
    lastActivityAt: '2026-12-29T10:00:00Z',
    createdAt: '2026-01-01T00:00:00Z',
    archived: false,
    technologies: ['Rust', 'Qt 6 / QML'],
    latestRelease: null,
  },
  {
    id: 2,
    name: 'plasma',
    path: 'plasma',
    pathWithNamespace: 'SnigdhaOS/desktop/themes/plasma',
    namespace: 'SnigdhaOS/desktop/themes',
    category: 'Themes & Artwork',
    description: 'Liquid Glass KDE Plasma 6 desktop experience.',
    webUrl: 'https://gitlab.com/SnigdhaOS/desktop/themes/plasma',
    defaultBranch: 'master',
    topics: ['kde-plasma', 'qml'],
    starCount: 5,
    forksCount: 1,
    openIssuesCount: 0,
    lastActivityAt: '2026-12-30T12:00:00Z',
    createdAt: '2026-01-02T00:00:00Z',
    archived: false,
    technologies: ['Qt 6 / QML', 'Wayland'],
    latestRelease: null,
  },
]

describe('gitlab utilities', () => {
  it('filters by query, category, and technology', () => {
    expect(
      filterAndSortProjects(sampleProjects, {
        query: 'kernel',
        category: 'All',
        technology: 'All',
        sort: 'activity',
      }),
    ).toHaveLength(1)

    expect(
      filterAndSortProjects(sampleProjects, {
        query: '',
        category: 'Themes & Artwork',
        technology: 'Wayland',
        sort: 'activity',
      })[0]?.path,
    ).toBe('plasma')
  })

  it('sorts by activity, name, and star count', () => {
    expect(
      filterAndSortProjects(sampleProjects, { query: '', category: 'All', technology: 'All', sort: 'activity' })[0]?.id,
    ).toBe(2)

    expect(
      filterAndSortProjects(sampleProjects, { query: '', category: 'All', technology: 'All', sort: 'name' })[0]?.id,
    ).toBe(1)

    expect(
      filterAndSortProjects(sampleProjects, { query: '', category: 'All', technology: 'All', sort: 'stars' })[0]?.id,
    ).toBe(2)
  })

  it('formats dates and repo names cleanly', () => {
    expect(formatShortDate('2026-11-11T00:00:00Z')).toContain('2026')
    expect(formatShortDate(null)).toBe('Undated')
    expect(humanizeRepoName('SnigdhaOS/apps/system-tools/hardware-tool')).toBe('Hardware Tool')
  })
})
