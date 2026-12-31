import { describe, expect, it } from 'vitest'
import {
  DOWNLOAD_BASELINES,
  emptyDownloadCounts,
  formatDownloadTotal,
  formatLocalClickCount,
  getDownloadTotal,
  incrementDownloadCount,
  parseDownloadCounts,
} from '../app/utils/downloadClicks'

describe('downloadClicks utilities', () => {
  it('returns zeroed counts for missing or invalid storage data', () => {
    expect(parseDownloadCounts(null)).toEqual(emptyDownloadCounts())
    expect(parseDownloadCounts('not-json')).toEqual(emptyDownloadCounts())
    expect(parseDownloadCounts('{"eclipse": -3, "decentralize": "abc"}')).toEqual({
      eclipse: 0,
      decentralize: 0,
    })
  })

  it('parses valid finite counts and floors decimals', () => {
    expect(parseDownloadCounts('{"eclipse": 4.9, "decentralize": 2}')).toEqual({
      eclipse: 4,
      decentralize: 2,
    })
  })

  it('increments only the targeted edition without mutating input', () => {
    const start = { eclipse: 2, decentralize: 5 }
    const next = incrementDownloadCount(start, 'eclipse')
    expect(next).toEqual({ eclipse: 3, decentralize: 5 })
    expect(start).toEqual({ eclipse: 2, decentralize: 5 })
  })

  it('formats singular and plural local click labels cleanly', () => {
    expect(formatLocalClickCount(0)).toBe('0 local clicks')
    expect(formatLocalClickCount(1)).toBe('1 local click')
    expect(formatLocalClickCount(12)).toBe('12 local clicks')
    expect(formatLocalClickCount(-5)).toBe('0 local clicks')
  })

  it('adds maintainer-provided historical baselines to local clicks without altering storage counts', () => {
    expect(DOWNLOAD_BASELINES).toEqual({ eclipse: 1964, decentralize: 8171 })
    expect(getDownloadTotal('eclipse', 0)).toBe(1964)
    expect(getDownloadTotal('eclipse', 3)).toBe(1967)
    expect(getDownloadTotal('decentralize', 1)).toBe(8172)
    expect(formatDownloadTotal('eclipse', 0)).toBe('1,964 (baseline)')
    expect(formatDownloadTotal('decentralize', 2)).toBe('8,173 (+2 local)')
  })
})
