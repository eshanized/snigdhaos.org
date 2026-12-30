import {
  BIRTHDAY_END_TIMESTAMP,
  BIRTHDAY_EXPERIENCE,
  BIRTHDAY_LAUNCH_TIMESTAMP,
} from '~/data/birthday'
import {
  getBirthdayPhase,
  getCountdownBreakdown,
  getIlluminatedLightCount,
  getNextTickDelayMs,
  type BirthdayPhase,
} from '~/utils/birthday'

export interface UseBirthdaySessionOptions {
  /** Optional overrides for tests or previews. */
  launchTimestamp?: number
  endTimestamp?: number
}

export function useBirthdaySession(options: UseBirthdaySessionOptions = {}) {
  const launchMs = options.launchTimestamp ?? BIRTHDAY_LAUNCH_TIMESTAMP
  const endMs = options.endTimestamp ?? BIRTHDAY_END_TIMESTAMP

  // SSR-safe: phase and countdown are initialized on client mount to prevent hydration mismatches.
  const isHydrated = ref(false)
  const nowMs = ref<number>(launchMs - 1)
  const prefersReducedMotion = ref<boolean>(false)
  const justTransitioned = ref<boolean>(false)
  const announcement = ref<string>('')

  let tickTimer: ReturnType<typeof setTimeout> | null = null
  let motionQuery: MediaQueryList | null = null
  let previousPhase: BirthdayPhase | null = null

  const phase = computed<BirthdayPhase>(() =>
    getBirthdayPhase(nowMs.value, launchMs, endMs),
  )

  const isPreLaunch = computed(() => isHydrated.value && phase.value === 'pre-launch')
  const isLive = computed(() => isHydrated.value && phase.value === 'live')
  const isEnded = computed(() => isHydrated.value && phase.value === 'ended')

  const countdown = computed(() =>
    getCountdownBreakdown(nowMs.value, launchMs),
  )

  const litCount = computed(() =>
    getIlluminatedLightCount(nowMs.value, launchMs),
  )

  function clearTickTimer() {
    if (tickTimer !== null) {
      clearTimeout(tickTimer)
      tickTimer = null
    }
  }

  function detachVisibilityListener() {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }

  function syncClock() {
    const current = Date.now()
    nowMs.value = current
    const nextPhase = getBirthdayPhase(current, launchMs, endMs)

    if (previousPhase === 'pre-launch' && nextPhase === 'live') {
      justTransitioned.value = true
      announcement.value = `${BIRTHDAY_EXPERIENCE.headline} ${BIRTHDAY_EXPERIENCE.subtitle}`
    } else if (previousPhase === 'live' && nextPhase === 'ended') {
      announcement.value = `${BIRTHDAY_EXPERIENCE.title} has closed.`
    }
    previousPhase = nextPhase

    clearTickTimer()
    const nextDelay = getNextTickDelayMs(current, launchMs, endMs)
    if (nextDelay !== null) {
      tickTimer = setTimeout(syncClock, nextDelay)
    } else {
      detachVisibilityListener()
    }
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
      syncClock()
    }
  }

  function handleMotionChange(event: MediaQueryListEvent) {
    prefersReducedMotion.value = event.matches
  }

  onMounted(() => {
    if (typeof window.matchMedia === 'function') {
      motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.value = motionQuery.matches
      motionQuery.addEventListener('change', handleMotionChange)
    }

    const initialNow = Date.now()
    nowMs.value = initialNow
    previousPhase = getBirthdayPhase(initialNow, launchMs, endMs)
    isHydrated.value = true

    const nextDelay = getNextTickDelayMs(initialNow, launchMs, endMs)
    if (nextDelay !== null) {
      tickTimer = setTimeout(syncClock, nextDelay)
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }
  })

  onBeforeUnmount(() => {
    clearTickTimer()
    detachVisibilityListener()
    if (motionQuery) {
      motionQuery.removeEventListener('change', handleMotionChange)
      motionQuery = null
    }
  })

  return {
    launchMs,
    endMs,
    isHydrated,
    prefersReducedMotion,
    justTransitioned,
    announcement,
    phase,
    isPreLaunch,
    isLive,
    isEnded,
    countdown,
    litCount,
    syncClock,
  }
}
