import {
  DOWNLOAD_CLICKS_STORAGE_KEY,
  emptyDownloadCounts,
  incrementDownloadCount,
  parseDownloadCounts,
  type DownloadClickCounts,
  type DownloadEditionKey,
} from '~/utils/downloadClicks'

function isEditionKey(value: string): value is DownloadEditionKey {
  return value === 'eclipse' || value === 'decentralize'
}

export function useDownloadClicks() {
  const counts = useState<DownloadClickCounts>('download-clicks', emptyDownloadCounts)
  const hydrated = useState<boolean>('download-clicks-hydrated', () => false)

  onMounted(() => {
    if (!hydrated.value) {
      try {
        counts.value = parseDownloadCounts(window.localStorage.getItem(DOWNLOAD_CLICKS_STORAGE_KEY))
      } catch {
        counts.value = emptyDownloadCounts()
      }
      hydrated.value = true
    }
  })

  function recordClick(key: string) {
    if (!isEditionKey(key)) return
    const next = incrementDownloadCount(counts.value, key)
    counts.value = next
    if (import.meta.client) {
      try {
        window.localStorage.setItem(DOWNLOAD_CLICKS_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota or private browsing errors.
      }
    }
  }

  function getCount(key: string): number {
    if (!isEditionKey(key)) return 0
    return counts.value[key]
  }

  return {
    counts: readonly(counts),
    hydrated: readonly(hydrated),
    recordClick,
    getCount,
  }
}
