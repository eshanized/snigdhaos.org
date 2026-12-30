import {
  BIRTHDAY_CANONICAL_TIMEZONE,
  BIRTHDAY_END_TIMESTAMP,
  BIRTHDAY_END_UTC,
  BIRTHDAY_LAUNCH_TIMESTAMP,
  BIRTHDAY_LAUNCH_UTC,
  BIRTHDAY_LIGHT_COUNT,
} from '../data/birthday'

export type BirthdayPhase = 'pre-launch' | 'live' | 'ended'

export interface CountdownBreakdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
}

export interface FormattedInstant {
  full: string
  date: string
  time: string
  timeZone: string
}

const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR = 60 * MS_PER_MINUTE
const MS_PER_DAY = 24 * MS_PER_HOUR
const THIRTY_ONE_DAYS_MS = 31 * MS_PER_DAY
const PRE_LAUNCH_MIN_LIT = 7
const MAX_TIMEOUT_MS = 2_147_483_647

/**
 * Determines the session phase strictly against the single Asia/Dhaka window:
 *   - pre-launch: before Dec 31, 2026 00:00:00 Asia/Dhaka (2026-12-30T18:00:00.000Z)
 *   - live:       [Dec 31, 2026 00:00:00, Jan 1, 2027 00:00:00) Asia/Dhaka
 *   - ended:      at or after Jan 1, 2027 00:00:00 Asia/Dhaka (2026-12-31T18:00:00.000Z)
 */
export function getBirthdayPhase(
  nowMs: number,
  launchMs: number = BIRTHDAY_LAUNCH_TIMESTAMP,
  endMs: number = BIRTHDAY_END_TIMESTAMP,
): BirthdayPhase {
  if (nowMs < launchMs) return 'pre-launch'
  if (nowMs < endMs) return 'live'
  return 'ended'
}

/**
 * Computes countdown components purely from absolute UTC epoch timestamps.
 * Uses ceil-to-second while pre-launch so the final sub-second displays 00:00:01
 * rather than prematurely showing 00:00:00 while still locked.
 */
export function getCountdownBreakdown(
  nowMs: number,
  launchMs: number = BIRTHDAY_LAUNCH_TIMESTAMP,
): CountdownBreakdown {
  const totalMs = Math.max(0, launchMs - nowMs)
  if (totalMs === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 }
  }

  const totalSeconds = Math.ceil(totalMs / MS_PER_SECOND)
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3_600)
  const minutes = Math.floor((totalSeconds % 3_600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, totalMs }
}

/**
 * Formats an instant strictly in the center timezone (Asia/Dhaka) via Intl.DateTimeFormat.
 */
export function formatDhakaInstant(
  utcIso: string = BIRTHDAY_LAUNCH_UTC,
): FormattedInstant {
  const instant = new Date(utcIso)
  const timeZone = BIRTHDAY_CANONICAL_TIMEZONE

  const date = new Intl.DateTimeFormat('en-US', {
    timeZone,
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(instant)

  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(instant)

  return {
    full: `${date}, ${time}`,
    date,
    time,
    timeZone,
  }
}

export function formatDhakaWindowBounds(
  launchUtc: string = BIRTHDAY_LAUNCH_UTC,
  endUtc: string = BIRTHDAY_END_UTC,
): { start: FormattedInstant; end: FormattedInstant } {
  return {
    start: formatDhakaInstant(launchUtc),
    end: formatDhakaInstant(endUtc),
  }
}

/**
 * Computes how many of the 31 lights are illuminated at a given timestamp.
 * Pre-launch illuminates progressively from 7 to 30 lights; live/ended hold all 31.
 */
export function getIlluminatedLightCount(
  nowMs: number,
  launchMs: number = BIRTHDAY_LAUNCH_TIMESTAMP,
): number {
  if (nowMs >= launchMs) {
    return BIRTHDAY_LIGHT_COUNT
  }

  const remainingMs = launchMs - nowMs
  if (remainingMs >= THIRTY_ONE_DAYS_MS) {
    return PRE_LAUNCH_MIN_LIT
  }

  const progress = 1 - remainingMs / THIRTY_ONE_DAYS_MS
  const span = BIRTHDAY_LIGHT_COUNT - 1 - PRE_LAUNCH_MIN_LIT
  return Math.min(BIRTHDAY_LIGHT_COUNT - 1, PRE_LAUNCH_MIN_LIT + Math.floor(progress * span))
}

/**
 * Calculates the delay in milliseconds until the next meaningful state tick:
 *   - pre-launch: aligned to the next second boundary without overshooting launchMs
 *   - live:       one single wake-up at endMs (clamped to MAX_TIMEOUT_MS), no polling
 *   - ended:      null (stop scheduling timers completely)
 */
export function getNextTickDelayMs(
  nowMs: number,
  launchMs: number = BIRTHDAY_LAUNCH_TIMESTAMP,
  endMs: number = BIRTHDAY_END_TIMESTAMP,
): number | null {
  if (nowMs < launchMs) {
    const remaining = launchMs - nowMs
    const msUntilNextSecond = MS_PER_SECOND - (nowMs % MS_PER_SECOND)
    return Math.max(1, Math.min(msUntilNextSecond, remaining, MAX_TIMEOUT_MS))
  }

  if (nowMs < endMs) {
    const remaining = endMs - nowMs
    return Math.max(1, Math.min(remaining, MAX_TIMEOUT_MS))
  }

  return null
}

export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0')
}
