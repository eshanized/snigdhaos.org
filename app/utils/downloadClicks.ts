export type DownloadEditionKey = 'eclipse' | 'decentralize'

export type DownloadClickCounts = Record<DownloadEditionKey, number>

export const DOWNLOAD_CLICKS_STORAGE_KEY = 'snigdhaos-download-clicks-v1'

/** Maintainer-provided historical download baselines (added to local browser clicks for display). */
export const DOWNLOAD_BASELINES: DownloadClickCounts = {
  eclipse: 1964,
  decentralize: 8171,
}

export function emptyDownloadCounts(): DownloadClickCounts {
  return {
    eclipse: 0,
    decentralize: 0,
  }
}

function sanitizeCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return 0
  return Math.floor(value)
}

export function parseDownloadCounts(raw: string | null): DownloadClickCounts {
  if (!raw) return emptyDownloadCounts()
  try {
    const parsed = JSON.parse(raw) as Partial<Record<string, unknown>>
    if (!parsed || typeof parsed !== 'object') return emptyDownloadCounts()
    return {
      eclipse: sanitizeCount(parsed.eclipse),
      decentralize: sanitizeCount(parsed.decentralize),
    }
  } catch {
    return emptyDownloadCounts()
  }
}

export function incrementDownloadCount(
  counts: DownloadClickCounts,
  key: DownloadEditionKey,
): DownloadClickCounts {
  return {
    ...counts,
    [key]: sanitizeCount(counts[key]) + 1,
  }
}

export function getDownloadTotal(key: DownloadEditionKey, localCount: number): number {
  return DOWNLOAD_BASELINES[key] + sanitizeCount(localCount)
}

export function formatDownloadTotal(key: DownloadEditionKey, localCount: number): string {
  const safeLocal = sanitizeCount(localCount)
  const total = getDownloadTotal(key, safeLocal).toLocaleString('en-US')
  if (safeLocal === 0) return `${total} (baseline)`
  return `${total} (+${safeLocal.toLocaleString('en-US')} local)`
}

export function formatLocalClickCount(count: number): string {
  const safe = sanitizeCount(count)
  return safe === 1 ? '1 local click' : `${safe.toLocaleString('en-US')} local clicks`
}
