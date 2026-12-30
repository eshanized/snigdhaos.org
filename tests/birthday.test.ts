import { describe, expect, it } from 'vitest'
import {
  BIRTHDAY_CANONICAL_TIMEZONE,
  BIRTHDAY_END_TIMESTAMP,
  BIRTHDAY_END_UTC,
  BIRTHDAY_LAUNCH_TIMESTAMP,
  BIRTHDAY_LAUNCH_UTC,
  BIRTHDAY_LIGHTS,
  BIRTHDAY_LIGHT_COUNT,
  CONSTELLATION_EDGES,
} from '../app/data/birthday'
import {
  formatDhakaInstant,
  formatDhakaWindowBounds,
  getBirthdayPhase,
  getCountdownBreakdown,
  getIlluminatedLightCount,
  getNextTickDelayMs,
} from '../app/utils/birthday'

describe('THE 31ST BOOT single-center Dhaka schedule & constellation data', () => {
  it('defines the exact 24-hour Asia/Dhaka window from Dec 31 12:00 AM to Jan 1 12:00 AM', () => {
    expect(BIRTHDAY_CANONICAL_TIMEZONE).toBe('Asia/Dhaka')
    expect(BIRTHDAY_LAUNCH_UTC).toBe('2026-12-30T18:00:00.000Z')
    expect(BIRTHDAY_END_UTC).toBe('2026-12-31T18:00:00.000Z')
    expect(BIRTHDAY_LAUNCH_TIMESTAMP).toBe(Date.UTC(2026, 11, 30, 18, 0, 0, 0))
    expect(BIRTHDAY_END_TIMESTAMP).toBe(Date.UTC(2026, 11, 31, 18, 0, 0, 0))
    expect(BIRTHDAY_END_TIMESTAMP - BIRTHDAY_LAUNCH_TIMESTAMP).toBe(24 * 60 * 60 * 1000)

    const { start, end } = formatDhakaWindowBounds()
    expect(start.date).toBe('December 31, 2026')
    expect(start.time).toBe('12:00 AM')
    expect(start.timeZone).toBe('Asia/Dhaka')
    expect(end.date).toBe('January 1, 2027')
    expect(end.time).toBe('12:00 AM')
    expect(end.timeZone).toBe('Asia/Dhaka')
  })

  it('formats instants exclusively in Asia/Dhaka', () => {
    const opening = formatDhakaInstant('2026-12-30T18:00:00.000Z')
    expect(opening.full).toBe('December 31, 2026, 12:00 AM')

    const closing = formatDhakaInstant('2026-12-31T18:00:00.000Z')
    expect(closing.full).toBe('January 1, 2027, 12:00 AM')
  })

  it('defines exactly 31 unique lights with valid edges and coordinates', () => {
    expect(BIRTHDAY_LIGHT_COUNT).toBe(31)
    expect(BIRTHDAY_LIGHTS).toHaveLength(31)

    const ids = new Set(BIRTHDAY_LIGHTS.map(light => light.id))
    expect(ids.size).toBe(31)

    for (const light of BIRTHDAY_LIGHTS) {
      expect(light.id).toBeGreaterThanOrEqual(1)
      expect(light.id).toBeLessThanOrEqual(31)
      expect(light.x).toBeGreaterThan(20)
      expect(light.x).toBeLessThan(940)
      expect(light.y).toBeGreaterThan(20)
      expect(light.y).toBeLessThan(580)
      expect(light.wish.trim().length).toBeGreaterThan(15)
    }

    for (const edge of CONSTELLATION_EDGES) {
      expect(ids.has(edge.from)).toBe(true)
      expect(ids.has(edge.to)).toBe(true)
    }
  })
})

describe('24-hour window gating, countdown, and scheduling', () => {
  it('opens at Dec 31 00:00 Dhaka and closes at Jan 1 00:00 Dhaka', () => {
    expect(getBirthdayPhase(BIRTHDAY_LAUNCH_TIMESTAMP - 1)).toBe('pre-launch')
    expect(getBirthdayPhase(BIRTHDAY_LAUNCH_TIMESTAMP)).toBe('live')
    expect(getBirthdayPhase(BIRTHDAY_LAUNCH_TIMESTAMP + 1)).toBe('live')
    expect(getBirthdayPhase(BIRTHDAY_END_TIMESTAMP - 1)).toBe('live')
    expect(getBirthdayPhase(BIRTHDAY_END_TIMESTAMP)).toBe('ended')
    expect(getBirthdayPhase(BIRTHDAY_END_TIMESTAMP + 1)).toBe('ended')
    expect(getBirthdayPhase(Date.UTC(2027, 5, 15, 12, 0, 0))).toBe('ended')
  })

  it('computes countdown breakdown accurately up to launch', () => {
    expect(getCountdownBreakdown(BIRTHDAY_LAUNCH_TIMESTAMP - 1)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 1,
      totalMs: 1,
    })

    expect(getCountdownBreakdown(BIRTHDAY_LAUNCH_TIMESTAMP)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    })

    const offset = 1 * 86_400_000 + 2 * 3_600_000 + 3 * 60_000 + 4 * 1_000
    expect(getCountdownBreakdown(BIRTHDAY_LAUNCH_TIMESTAMP - offset)).toEqual({
      days: 1,
      hours: 2,
      minutes: 3,
      seconds: 4,
      totalMs: offset,
    })
  })

  it('schedules exact start tick, single end wake-up during live, and stops after ended', () => {
    expect(getNextTickDelayMs(BIRTHDAY_LAUNCH_TIMESTAMP - 250)).toBe(250)
    expect(getNextTickDelayMs(BIRTHDAY_LAUNCH_TIMESTAMP - 1)).toBe(1)
    expect(getNextTickDelayMs(BIRTHDAY_LAUNCH_TIMESTAMP - 10_400)).toBe(400)
    // During live: single timeout straight to endMs (no 1-second polling)
    expect(getNextTickDelayMs(BIRTHDAY_LAUNCH_TIMESTAMP)).toBe(24 * 60 * 60 * 1000)
    expect(getNextTickDelayMs(BIRTHDAY_END_TIMESTAMP - 5_000)).toBe(5_000)
    // Ended: stop completely
    expect(getNextTickDelayMs(BIRTHDAY_END_TIMESTAMP)).toBeNull()
    expect(getNextTickDelayMs(BIRTHDAY_END_TIMESTAMP + 5_000)).toBeNull()
  })

  it('illuminates progressively pre-launch and reaches 31/31 at launch', () => {
    expect(getIlluminatedLightCount(BIRTHDAY_LAUNCH_TIMESTAMP - 40 * 86_400_000)).toBe(7)
    const oneHourBefore = getIlluminatedLightCount(BIRTHDAY_LAUNCH_TIMESTAMP - 3_600_000)
    expect(oneHourBefore).toBeGreaterThanOrEqual(29)
    expect(oneHourBefore).toBeLessThanOrEqual(30)
    expect(getIlluminatedLightCount(BIRTHDAY_LAUNCH_TIMESTAMP - 1)).toBeLessThanOrEqual(30)
    expect(getIlluminatedLightCount(BIRTHDAY_LAUNCH_TIMESTAMP)).toBe(31)
  })
})
