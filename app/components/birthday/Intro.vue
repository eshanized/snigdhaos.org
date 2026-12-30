<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { ArrowRight, Download, Heart, Mail, RotateCcw, Sparkles, X } from 'lucide-vue-next'
import {
  ASCII_PORTRAIT_META,
  ASCII_PORTRAIT_PALETTE,
  ASCII_PORTRAIT_ROWS,
} from '~/data/asciiPortrait'
import {
  BIRTHDAY_EXPERIENCE,
  BIRTHDAY_LETTER,
  BIRTHDAY_LIGHTS,
  LIGHT_TONE_HEX,
} from '~/data/birthday'

const { isLive, isEnded, prefersReducedMotion, syncClock } = useBirthdaySession()

const dismissed = ref(false)
const showLetter = ref(false)
const activeWishIdx = ref<number | null>(null)
const replayKey = ref(0)
const canvasRef = ref<HTMLCanvasElement | null>(null)

const asciiImageUrl = useAssetUrl(ASCII_PORTRAIT_META.imagePath)

const isVisible = computed(() => isLive.value && !dismissed.value && !isEnded.value)

const HEADLINE_WORDS = computed(() => BIRTHDAY_EXPERIENCE.headline.split(' '))

// 31 floating wish stars positioned delicately along the periphery
interface StageStar {
  id: number
  left: string
  top: string
  size: number
  color: string
  delay: number
  isHeart: boolean
}

const STAGE_STARS: readonly StageStar[] = BIRTHDAY_LIGHTS.map((light, i) => {
  const angle = -Math.PI / 2 + (i * Math.PI * 2) / 31
  const rx = 43.5 + (i % 3) * 3.1
  const ry = 40.5 + ((i + 1) % 3) * 3.6
  const x = 50 + Math.cos(angle) * rx
  const y = 50 + Math.sin(angle) * ry
  return {
    id: light.id,
    left: `${Math.max(4, Math.min(96, x)).toFixed(2)}%`,
    top: `${Math.max(6, Math.min(94, y)).toFixed(2)}%`,
    size: i % 5 === 0 ? 11 : i % 2 === 0 ? 4 : 3,
    color: LIGHT_TONE_HEX[light.tone],
    delay: 1.9 + (i % 10) * 0.12,
    isHeart: i % 5 === 0,
  }
})

// Delicate decorative side hearts around the portrait frame
const PORTRAIT_ACCENT_HEARTS = [
  { id: 1, style: { left: '-14px', top: '20%' }, size: 14, delay: '0s', duration: '4.6s' },
  { id: 2, style: { right: '-16px', top: '34%' }, size: 12, delay: '1.1s', duration: '5.2s' },
  { id: 3, style: { left: '-12px', bottom: '24%' }, size: 11, delay: '2.2s', duration: '4.9s' },
  { id: 4, style: { right: '-13px', bottom: '18%' }, size: 15, delay: '0.6s', duration: '5.6s' },
] as const

const activeWish = computed(() => {
  if (activeWishIdx.value === null) return null
  return BIRTHDAY_LIGHTS[activeWishIdx.value] ?? null
})

function revealNextWish(event?: MouseEvent) {
  if (activeWishIdx.value === null) {
    activeWishIdx.value = BIRTHDAY_LIGHTS.length - 1
  } else {
    activeWishIdx.value = (activeWishIdx.value + 1) % BIRTHDAY_LIGHTS.length
  }
  if (event) {
    spawnHeartBurst(event.clientX, event.clientY, 12)
  }
}

function selectStarWish(idx: number, event: MouseEvent) {
  activeWishIdx.value = activeWishIdx.value === idx ? null : idx
  spawnHeartBurst(event.clientX, event.clientY, 14)
}

function onStageClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (target?.closest('button, a, [data-no-burst]')) return
  spawnHeartBurst(event.clientX, event.clientY, 10)
}

function replayIntro() {
  activeWishIdx.value = null
  showLetter.value = false
  replayKey.value += 1
  stopCanvas()
  nextTick(() => startCanvas())
}

function dismissIntro() {
  showLetter.value = false
  dismissed.value = true
}

function onKeydown(event: KeyboardEvent) {
  if (!isVisible.value) return
  if (event.key === 'Escape') {
    if (showLetter.value) {
      showLetter.value = false
    } else {
      dismissIntro()
    }
  }
}

// ---------------------------------------------------------------------------
// Lightweight Canvas 2D Engine: rising vector hearts, falling rose petals,
// twinkling pearl motes, double shockwave rings, and click heart bursts
// ---------------------------------------------------------------------------
type ParticleKind = 'ember' | 'heart' | 'petal' | 'burst-heart' | 'burst-spark'

interface Particle {
  kind: ParticleKind
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  rot: number
  vRot: number
  swayPhase: number
  swayAmp: number
  hue: 'crimson' | 'rose' | 'blush' | 'pearl'
  life: number
  maxLife: number
  filled: boolean
}

interface ShockRing {
  x: number
  y: number
  radius: number
  speed: number
  alpha: number
  width: number
}

const COLOR_MAP: Record<Particle['hue'], [number, number, number]> = {
  crimson: [230, 57, 86],
  rose: [244, 114, 138],
  blush: [255, 168, 188],
  pearl: [253, 242, 244],
}

let rafId: number | null = null
let resizeHandler: (() => void) | null = null
let canvasParticles: Particle[] = []
let shockRings: ShockRing[] = []
let startTime = 0
let primaryBurstFired = false
let secondaryBurstFired = false

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
  filled: boolean,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.beginPath()
  const top = -size * 0.35
  ctx.moveTo(0, size * 0.55)
  ctx.bezierCurveTo(-size * 0.9, -size * 0.05, -size * 0.85, top - size * 0.55, 0, top)
  ctx.bezierCurveTo(size * 0.85, top - size * 0.55, size * 0.9, -size * 0.05, 0, size * 0.55)
  ctx.closePath()
  if (filled) {
    ctx.fillStyle = color
    ctx.fill()
  } else {
    ctx.strokeStyle = color
    ctx.lineWidth = 1.2
    ctx.stroke()
  }
  ctx.restore()
}

function drawPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.beginPath()
  ctx.moveTo(0, -size)
  ctx.bezierCurveTo(size * 0.72, -size * 0.55, size * 0.65, size * 0.55, 0, size)
  ctx.bezierCurveTo(-size * 0.65, size * 0.55, -size * 0.72, -size * 0.55, 0, -size)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

function spawnHeartBurst(originX: number, originY: number, count = 14) {
  if (prefersReducedMotion.value) return
  const hues: ReadonlyArray<Particle['hue']> = ['crimson', 'rose', 'blush', 'pearl']
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.32
    const speed = 1.4 + Math.random() * 3.0
    const isHeart = i % 3 !== 0
    canvasParticles.push({
      kind: isHeart ? 'burst-heart' : 'burst-spark',
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      size: isHeart ? 4.5 + Math.random() * 5 : 1.8 + Math.random() * 2.4,
      alpha: isHeart ? 0.92 : 0.95,
      rot: (Math.random() - 0.5) * 0.6,
      vRot: (Math.random() - 0.5) * 0.04,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0,
      hue: hues[i % hues.length]!,
      life: 0,
      maxLife: 70 + Math.random() * 55,
      filled: i % 2 === 0,
    })
  }
  shockRings.push({
    x: originX,
    y: originY,
    radius: 8,
    speed: 4.5,
    alpha: 0.42,
    width: 1.4,
  })
}

function stopCanvas() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
    resizeHandler = null
  }
}

function startCanvas() {
  const canvas = canvasRef.value
  if (!canvas || prefersReducedMotion.value) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = 0
  let height = 0
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  function resize() {
    if (!canvas) return
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  resize()
  resizeHandler = resize
  window.addEventListener('resize', resize, { passive: true })

  const hues: ReadonlyArray<Particle['hue']> = ['crimson', 'rose', 'blush', 'pearl']
  canvasParticles = []
  shockRings = []

  // Soft rising embers
  for (let i = 0; i < 30; i++) {
    canvasParticles.push({
      kind: 'ember',
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.22 - Math.random() * 0.42,
      size: 1 + Math.random() * 2.1,
      alpha: 0.18 + Math.random() * 0.4,
      rot: 0,
      vRot: 0,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.25,
      hue: hues[i % 4]!,
      life: Math.random() * 100,
      maxLife: 200,
      filled: true,
    })
  }

  // Rising delicate love hearts
  for (let i = 0; i < 14; i++) {
    canvasParticles.push({
      kind: 'heart',
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: -0.35 - Math.random() * 0.42,
      size: 5 + Math.random() * 7,
      alpha: 0.14 + Math.random() * 0.22,
      rot: (Math.random() - 0.5) * 0.45,
      vRot: (Math.random() - 0.5) * 0.008,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.45 + Math.random() * 0.35,
      hue: i % 3 === 0 ? 'blush' : i % 2 === 0 ? 'rose' : 'crimson',
      life: Math.random() * 200,
      maxLife: 300,
      filled: i % 2 === 0,
    })
  }

  // Slowly drifting translucent rose petals
  for (let i = 0; i < 12; i++) {
    canvasParticles.push({
      kind: 'petal',
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.16 + Math.random() * 0.28,
      vy: 0.32 + Math.random() * 0.38,
      size: 4 + Math.random() * 4.5,
      alpha: 0.11 + Math.random() * 0.16,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.55,
      hue: i % 2 === 0 ? 'crimson' : 'rose',
      life: Math.random() * 200,
      maxLife: 300,
      filled: true,
    })
  }

  primaryBurstFired = false
  secondaryBurstFired = false
  startTime = performance.now()

  function tick(now: number) {
    const elapsed = (now - startTime) / 1000
    ctx!.clearRect(0, 0, width, height)

    const cx = width * (width >= 960 ? 0.32 : 0.5)
    const cy = height * (width >= 960 ? 0.5 : 0.34)

    // Primary bloom + heart burst as her portrait completes materialization
    if (!primaryBurstFired && elapsed >= 2.25) {
      primaryBurstFired = true
      shockRings.push({ x: cx, y: cy, radius: 18, speed: 9.2, alpha: 0.65, width: 2.0 })
      spawnHeartBurst(cx, cy, 26)
    }

    // Gentle second heartbeat ring
    if (!secondaryBurstFired && elapsed >= 2.65) {
      secondaryBurstFired = true
      shockRings.push({ x: cx, y: cy, radius: 16, speed: 6.4, alpha: 0.45, width: 1.4 })
    }

    // Update & render shockwave rings
    for (let i = shockRings.length - 1; i >= 0; i--) {
      const ring = shockRings[i]!
      ring.radius += ring.speed
      ring.alpha *= 0.962
      ctx!.beginPath()
      ctx!.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2)
      ctx!.strokeStyle = `rgba(244, 114, 138, ${ring.alpha.toFixed(3)})`
      ctx!.lineWidth = ring.width
      ctx!.stroke()
      if (ring.alpha <= 0.008) shockRings.splice(i, 1)
    }

    // Update & render all particles
    for (let i = canvasParticles.length - 1; i >= 0; i--) {
      const p = canvasParticles[i]!
      p.life += 1
      const [r, g, b] = COLOR_MAP[p.hue]

      if (p.kind === 'burst-heart' || p.kind === 'burst-spark') {
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.965
        p.vy = p.vy * 0.965 - 0.006
        p.rot += p.vRot
        const fade = Math.max(0, 1 - p.life / p.maxLife)
        const rgba = `rgba(${r}, ${g}, ${b}, ${(p.alpha * fade).toFixed(3)})`
        if (p.kind === 'burst-heart') {
          drawHeart(ctx!, p.x, p.y, p.size * (0.7 + fade * 0.4), p.rot, rgba, p.filled)
        } else {
          ctx!.beginPath()
          ctx!.arc(p.x, p.y, p.size * (0.65 + fade * 0.45), 0, Math.PI * 2)
          ctx!.fillStyle = rgba
          ctx!.fill()
        }
        if (fade <= 0.01) canvasParticles.splice(i, 1)
        continue
      }

      const sway = Math.sin(now / 1200 + p.swayPhase) * p.swayAmp
      p.x += p.vx + sway * 0.45
      p.y += p.vy
      p.rot += p.vRot

      if (p.kind === 'petal') {
        if (p.y > height + 20) {
          p.y = -20
          p.x = Math.random() * width
        }
        if (p.x > width + 20) p.x = -20
        drawPetal(ctx!, p.x, p.y, p.size, p.rot, `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`)
      } else if (p.kind === 'heart') {
        if (p.y < -24) {
          p.y = height + 24
          p.x = Math.random() * width
        }
        const pulse = 0.8 + Math.sin(now / 950 + p.swayPhase) * 0.2
        drawHeart(
          ctx!,
          p.x,
          p.y,
          p.size,
          p.rot + sway * 0.16,
          `rgba(${r}, ${g}, ${b}, ${(p.alpha * pulse).toFixed(3)})`,
          p.filled,
        )
      } else {
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        const pulse = 0.68 + Math.sin(now / 850 + p.life) * 0.32
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * pulse).toFixed(3)})`
        ctx!.fill()
      }
    }

    rafId = requestAnimationFrame(tick)
  }

  rafId = requestAnimationFrame(tick)
}

function handlePageShow(event: PageTransitionEvent) {
  syncClock()
  if (event.persisted && isLive.value && !isEnded.value) {
    const wasVisible = isVisible.value
    dismissed.value = false
    showLetter.value = false
    activeWishIdx.value = null
    replayKey.value += 1
    if (wasVisible) {
      stopCanvas()
      nextTick(() => startCanvas())
    }
  }
}

watch(
  isVisible,
  async (open) => {
    if (typeof document === 'undefined') return
    if (open) {
      document.documentElement.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      startCanvas()
    } else {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKeydown)
      stopCanvas()
    }
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('pageshow', handlePageShow)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('pageshow', handlePageShow)
  }
  stopCanvas()
})
</script>

<template>
  <AnimatePresence>
    <Motion
      v-if="isVisible"
      key="birthday-intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Happy Birthday, Snigdha."
      :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }"
      :animate="{ opacity: 1 }"
      :exit="prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }"
      :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      class="fixed inset-0 z-[200] bg-[#090c12] text-[#fdf2f4] overflow-y-auto overflow-x-hidden"
      @click="onStageClick"
    >
      <!-- Ambient crimson & rose aurora layers -->
      <div
        class="pointer-events-none fixed inset-0 intro-aurora"
        :class="{ 'no-anim': prefersReducedMotion }"
        aria-hidden="true"
      />

      <!-- Canvas 2D: rising hearts, falling rose petals, embers, shockwaves, click bursts -->
      <canvas
        ref="canvasRef"
        class="pointer-events-none fixed inset-0 w-full h-full"
        aria-hidden="true"
      />

      <!-- Act I: Animated ECG-heartbeat line tracing into a delicate glowing outline heart -->
      <svg
        v-if="!prefersReducedMotion"
        :key="`ecg-${replayKey}`"
        viewBox="0 0 1200 180"
        class="pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 w-full h-[140px] sm:h-[180px] z-[5] intro-ecg-wrap"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ecg-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#E63956" stop-opacity="0" />
            <stop offset="28%" stop-color="#E63956" stop-opacity="0.9" />
            <stop offset="50%" stop-color="#FDF2F4" stop-opacity="1" />
            <stop offset="72%" stop-color="#F4728A" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#E63956" stop-opacity="0" />
          </linearGradient>
          <filter id="ecg-glow" x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M0 90 H420 L452 90 L470 58 L488 124 L510 34 L534 146 L556 72 L572 90 H600 M600 90 C584 62, 548 64, 558 92 C568 118, 600 132, 600 132 C600 132, 632 118, 642 92 C652 64, 616 62, 600 90 M600 90 H628 L644 72 L666 146 L690 34 L712 124 L730 58 L748 90 H1200"
          fill="none"
          stroke="url(#ecg-grad)"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          filter="url(#ecg-glow)"
          class="intro-ecg-path"
        />
      </svg>

      <!-- 31 clickable surprise wish stars & mini hearts around the periphery -->
      <div class="hidden sm:block pointer-events-none fixed inset-0 z-[6]">
        <button
          v-for="(star, idx) in STAGE_STARS"
          :key="star.id"
          type="button"
          class="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-150 focus-visible:outline-2 focus-visible:outline-[#f4728a]"
          :style="{
            left: star.left,
            top: star.top,
          }"
          :aria-label="`Reveal birthday wish ${star.id} of 31`"
          @click="selectStarWish(idx, $event)"
        >
          <Heart
            v-if="star.isHeart"
            :size="star.size"
            class="intro-star fill-current"
            :class="{ 'no-anim': prefersReducedMotion, 'is-active': activeWishIdx === idx }"
            :style="{
              color: star.color,
              filter: `drop-shadow(0 0 6px ${star.color})`,
              animationDelay: `${star.delay}s`,
            }"
            aria-hidden="true"
          />
          <span
            v-else
            class="block rounded-full intro-star"
            :class="{ 'no-anim': prefersReducedMotion, 'is-active': activeWishIdx === idx }"
            :style="{
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: `0 0 10px ${star.color}`,
              animationDelay: `${star.delay}s`,
            }"
          />
        </button>
      </div>

      <!-- Quiet always-accessible replay & skip controls -->
      <div class="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2">
        <button
          v-if="!prefersReducedMotion"
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#fdf2f4]/14 bg-[#0d1119]/75 backdrop-blur-md font-mono text-[11px] text-[#c9b2b8] hover:text-[#f4728a] hover:border-[#f4728a]/50 transition-colors cursor-pointer"
          @click="replayIntro"
        >
          <RotateCcw class="w-3 h-3" aria-hidden="true" />
          <span>replay</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#fdf2f4]/14 bg-[#0d1119]/75 backdrop-blur-md font-mono text-[11px] text-[#c9b2b8] hover:text-[#fdf2f4] hover:border-[#f4728a]/50 transition-colors cursor-pointer"
          @click="dismissIntro"
        >
          <span>skip</span>
          <X class="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <!-- Centerpiece stage: Her ASCII portrait (instead of logo) + Love-infused reveal -->
      <div
        :key="`stage-${replayKey}`"
        class="relative z-10 min-h-full flex items-center justify-center px-5 py-16 sm:px-10 sm:py-12"
      >
        <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <!-- Left / Top: Animated ASCII portrait of Snigdha with heartbeat halo & floating hearts -->
          <div class="lg:col-span-6 flex justify-center">
            <Motion
              :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 14 }"
              :animate="{ opacity: 1, scale: 1, y: 0 }"
              :transition="{ duration: 0.95, delay: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }"
              class="relative"
            >
              <!-- Soft heartbeat crimson aura breathing behind portrait -->
              <div
                class="pointer-events-none absolute -inset-6 rounded-[24px] portrait-aura"
                :class="{ 'no-anim': prefersReducedMotion }"
                aria-hidden="true"
              />

              <!-- Delicate floating heart icons flanking the portrait frame -->
              <template v-if="!prefersReducedMotion">
                <Heart
                  v-for="h in PORTRAIT_ACCENT_HEARTS"
                  :key="h.id"
                  :size="h.size"
                  class="pointer-events-none hidden sm:block absolute text-[#f4728a] fill-[#e63956]/70 z-20 floating-frame-heart"
                  :style="{
                    ...h.style,
                    animationDelay: h.delay,
                    animationDuration: h.duration,
                    filter: 'drop-shadow(0 0 8px rgba(230, 57, 86, 0.65))',
                  }"
                  aria-hidden="true"
                />
              </template>

              <div
                data-no-burst
                class="relative rounded-[14px] border border-[#f4728a]/30 bg-[#090c12]/92 p-3.5 sm:p-5 shadow-[0_0_95px_-22px_rgba(230,57,86,0.58)] overflow-hidden"
              >
                <!-- Corner hairline ticks -->
                <span class="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-[#f4728a]/70" aria-hidden="true" />
                <span class="pointer-events-none absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-[#f4728a]/70" aria-hidden="true" />
                <span class="pointer-events-none absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-[#f4728a]/70" aria-hidden="true" />
                <span class="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-[#f4728a]/70" aria-hidden="true" />

                <!-- Periodic gentle rose glass shimmer after portrait materializes -->
                <div
                  v-if="!prefersReducedMotion"
                  class="pointer-events-none absolute inset-0 portrait-shimmer z-10"
                  aria-hidden="true"
                />

                <!-- Row-by-row curtain reveal of her ASCII characters -->
                <div
                  class="relative overflow-hidden"
                  :class="{ 'ascii-materialize': !prefersReducedMotion }"
                >
                  <pre
                    class="m-0 font-mono text-[2.9px] min-[390px]:text-[3.25px] sm:text-[4.3px] lg:text-[4.65px] leading-[0.95] tracking-[0.015em] whitespace-pre select-none"
                    role="img"
                    :aria-label="ASCII_PORTRAIT_META.alt"
                  ><template v-for="(row, rowIdx) in ASCII_PORTRAIT_ROWS" :key="rowIdx"><template v-for="(span, spanIdx) in row" :key="spanIdx"><span v-if="span[1]" :style="{ color: ASCII_PORTRAIT_PALETTE[span[1]] }">{{ span[0] }}</span><template v-else>{{ span[0] }}</template></template>{{ rowIdx < ASCII_PORTRAIT_ROWS.length - 1 ? '\n' : '' }}</template></pre>

                  <!-- Glowing rose scanline sweeping downward as she materializes -->
                  <div
                    v-if="!prefersReducedMotion"
                    class="pointer-events-none absolute inset-x-0 h-[3px] ascii-scanline"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Motion>
          </div>

          <!-- Right / Bottom: Surprise headline, love flourish, wish toast, and actions -->
          <div class="lg:col-span-6 space-y-6 text-center lg:text-left">
            <Motion
              :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.65, delay: prefersReducedMotion ? 0 : 2.15, ease: [0.22, 1, 0.36, 1] }"
              class="inline-flex items-center gap-2 rounded-full border border-[#e63956]/45 bg-[#e63956]/12 px-3.5 py-1 font-mono text-[11px] text-[#f4728a]"
            >
              <Heart
                class="w-3 h-3 text-[#f4728a] fill-[#e63956] shrink-0"
                :class="{ 'heart-beat': !prefersReducedMotion }"
                aria-hidden="true"
              />
              <span>December 31, 2026</span>
            </Motion>

            <!-- Word-by-word staggered headline reveal -->
            <h1
              class="font-display-wide text-[clamp(2.85rem,6.2vw,4.95rem)] leading-[1.03] tracking-[0.01em] text-[#fdf2f4] flex flex-wrap justify-center lg:justify-start gap-x-[0.22em]"
              style="text-shadow: 0 0 46px rgba(230, 57, 86, 0.42);"
            >
              <Motion
                v-for="(word, idx) in HEADLINE_WORDS"
                :key="word"
                as="span"
                class="inline-block"
                :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26, filter: 'blur(6px)' }"
                :animate="{ opacity: 1, y: 0, filter: 'blur(0px)' }"
                :transition="{
                  duration: 0.72,
                  delay: prefersReducedMotion ? 0 : 2.3 + idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }"
              >
                {{ word }}
              </Motion>
            </h1>

            <!-- Delicate heart divider flourish -->
            <Motion
              :initial="prefersReducedMotion ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.3 }"
              :animate="{ opacity: 1, scaleX: 1 }"
              :transition="{ duration: 0.65, delay: prefersReducedMotion ? 0 : 2.68, ease: [0.22, 1, 0.36, 1] }"
              class="flex items-center justify-center lg:justify-start gap-3 origin-center lg:origin-left"
              aria-hidden="true"
            >
              <span class="h-px w-12 bg-gradient-to-r from-transparent to-[#e63956]/70" />
              <Heart class="w-3.5 h-3.5 text-[#f4728a] fill-[#e63956]/80" />
              <span class="h-px w-20 bg-gradient-to-r from-[#e63956]/70 to-transparent" />
            </Motion>

            <Motion
              as="p"
              :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.75, delay: prefersReducedMotion ? 0 : 2.76, ease: [0.22, 1, 0.36, 1] }"
              class="text-[1.02rem] sm:text-[1.12rem] leading-[1.68] text-[#c9b2b8] max-w-[46ch] mx-auto lg:mx-0"
            >
              {{ BIRTHDAY_EXPERIENCE.subtitle }}
            </Motion>

            <!-- Interactive controls & wish whisper reveal -->
            <Motion
              :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.65, delay: prefersReducedMotion ? 0 : 3.0 }"
              class="space-y-3"
            >
              <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  class="inline-flex items-center justify-center gap-2 h-[2.75rem] px-5 rounded-[0.45rem] bg-[#fdf2f4] text-[#0d1119] hover:bg-[#f9dde2] hover:shadow-[0_0_28px_-6px_rgba(244,114,138,0.7)] text-[0.9rem] font-semibold transition-all cursor-pointer"
                  @click="dismissIntro"
                >
                  <span>Enter Snigdha OS</span>
                  <ArrowRight class="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  class="inline-flex items-center justify-center gap-2 h-[2.75rem] px-4 rounded-[0.45rem] border border-[#f4728a]/45 bg-[#e63956]/12 text-[#fdf2f4] hover:bg-[#e63956]/26 hover:border-[#f4728a] hover:shadow-[0_0_24px_-8px_rgba(230,57,86,0.75)] text-[0.875rem] font-medium transition-all cursor-pointer"
                  @click="showLetter = true"
                >
                  <Mail class="w-4 h-4 text-[#f4728a]" aria-hidden="true" />
                  <span>Read the letter</span>
                </button>
              </div>

              <div class="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1">
                <button
                  type="button"
                  class="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#f4728a] hover:text-[#fdf2f4] transition-colors cursor-pointer"
                  @click="revealNextWish($event)"
                >
                  <Sparkles class="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{{ activeWish ? `next wish (${activeWish.code}/31)` : 'open a surprise wish' }}</span>
                </button>

                <a
                  :href="asciiImageUrl"
                  download="snigdha-ascii-portrait.png"
                  class="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#8c7078] hover:text-[#fdf2f4] transition-colors"
                >
                  <Download class="w-3.5 h-3.5" aria-hidden="true" />
                  <span>save portrait</span>
                </a>
              </div>

              <!-- Animated wish note when a star or wish button is tapped -->
              <div class="min-h-[3.75rem] pt-1">
                <AnimatePresence mode="wait">
                  <Motion
                    v-if="activeWish"
                    :key="activeWish.id"
                    :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }"
                    :animate="{ opacity: 1, y: 0, scale: 1 }"
                    :exit="{ opacity: 0, y: -4 }"
                    :transition="{ duration: 0.25 }"
                    class="inline-block text-left rounded-[8px] border border-[#e63956]/35 bg-[#121722]/88 px-4 py-2.5 max-w-[44ch] shadow-[0_0_28px_-12px_rgba(230,57,86,0.55)]"
                  >
                    <span class="flex items-center gap-1.5 font-mono text-[10.5px] text-[#f4728a]">
                      <Heart class="w-2.5 h-2.5 fill-[#e63956] text-[#f4728a]" aria-hidden="true" />
                      <span>light {{ activeWish.code }} · {{ activeWish.label }}</span>
                    </span>
                    <span class="block mt-0.5 text-[13px] leading-relaxed text-[#fdf2f4]/92">
                      {{ activeWish.wish }}
                    </span>
                  </Motion>
                  <p
                    v-else
                    key="tap-hint"
                    class="font-mono text-[10.5px] text-[#8c7078]/85 pt-2"
                  >
                    tap anywhere or any glowing star for a little burst of love
                  </p>
                </AnimatePresence>
              </div>
            </Motion>
          </div>
        </div>
      </div>

      <!-- Surprise editorial letter modal inside the intro -->
      <AnimatePresence>
        <Motion
          v-if="showLetter"
          key="intro-letter-modal"
          :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.22 }"
          class="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-[#05070b]/82 backdrop-blur-md"
          @click.self="showLetter = false"
        >
          <Motion
            :initial="prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.97 }"
            :animate="{ opacity: 1, y: 0, scale: 1 }"
            :exit="prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }"
            :transition="{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }"
            class="relative w-full max-w-[60ch] max-h-[85vh] overflow-y-auto rounded-[12px] border border-[#f4728a]/28 bg-[#0d1119] p-6 sm:p-10 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9),0_0_60px_-26px_rgba(230,57,86,0.45)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="intro-letter-title"
          >
            <button
              type="button"
              class="absolute top-4 right-4 p-1.5 rounded-[4px] text-[#8c7078] hover:text-[#fdf2f4] hover:bg-[#fdf2f4]/10 transition-colors cursor-pointer"
              aria-label="Close letter"
              @click="showLetter = false"
            >
              <X class="w-4 h-4" />
            </button>

            <p class="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#f4728a] mb-2">
              <Heart class="w-3 h-3 fill-[#e63956] text-[#f4728a]" aria-hidden="true" />
              <span>for you</span>
            </p>
            <h2
              id="intro-letter-title"
              class="font-display text-3xl sm:text-4xl leading-[1.06] text-[#fdf2f4] mb-6 pr-6"
            >
              {{ BIRTHDAY_LETTER.heading }}
            </h2>

            <div class="border-l-2 border-[#e63956] pl-5 sm:pl-7 space-y-5 text-[0.98rem] sm:text-[1.04rem] leading-[1.8] text-[#c9b2b8]">
              <p class="text-[#fdf2f4] font-medium">
                {{ BIRTHDAY_LETTER.salutation }}
              </p>
              <p
                v-for="(paragraph, idx) in BIRTHDAY_LETTER.paragraphs"
                :key="idx"
                :class="idx === 0 ? 'text-[#fdf2f4]' : undefined"
              >
                {{ paragraph }}
              </p>
              <div class="pt-3 flex items-end justify-between gap-4">
                <div>
                  <p class="text-sm text-[#8c7078]">
                    {{ BIRTHDAY_LETTER.closing }}
                  </p>
                  <p class="font-display text-2xl text-[#fdf2f4] tracking-[0.015em]">
                    {{ BIRTHDAY_LETTER.signature }}
                  </p>
                </div>
                <Heart
                  class="w-7 h-7 text-[#f4728a] fill-[#e63956]/80 shrink-0"
                  :class="{ 'heart-beat': !prefersReducedMotion }"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Motion>
        </Motion>
      </AnimatePresence>
    </Motion>
  </AnimatePresence>
</template>

<style scoped>
/* Slowly shifting ambient crimson aurora */
.intro-aurora {
  background:
    radial-gradient(ellipse at 32% 48%, rgba(230, 57, 86, 0.22), rgba(9, 12, 18, 0) 54%),
    radial-gradient(ellipse at 74% 38%, rgba(244, 114, 138, 0.12), rgba(9, 12, 18, 0) 50%),
    radial-gradient(ellipse at 50% 95%, rgba(190, 18, 60, 0.14), rgba(9, 12, 18, 0) 55%);
}

.intro-aurora:not(.no-anim) {
  animation: auroraBreathe 9s ease-in-out infinite alternate;
}

@keyframes auroraBreathe {
  0% { opacity: 0.85; transform: scale(1); }
  100% { opacity: 1; transform: scale(1.06); }
}

/* Act I: ECG heartbeat tracing into a heart outline */
.intro-ecg-wrap {
  animation: ecgFadeOut 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.intro-ecg-path {
  stroke-dasharray: 1650;
  stroke-dashoffset: 1650;
  animation: ecgDraw 1.25s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes ecgDraw {
  0% { stroke-dashoffset: 1650; }
  100% { stroke-dashoffset: 0; }
}

@keyframes ecgFadeOut {
  0%, 62% { opacity: 1; }
  100% { opacity: 0; }
}

/* Portrait breathing crimson heartbeat aura */
.portrait-aura {
  background: radial-gradient(circle, rgba(230, 57, 86, 0.28), rgba(244, 114, 138, 0.08) 45%, rgba(9, 12, 18, 0) 72%);
}

.portrait-aura:not(.no-anim) {
  animation: auraHeartbeat 3.4s ease-in-out infinite;
}

@keyframes auraHeartbeat {
  0%, 100% { transform: scale(0.96); opacity: 0.65; }
  14% { transform: scale(1.05); opacity: 0.95; }
  28% { transform: scale(0.99); opacity: 0.72; }
  42% { transform: scale(1.04); opacity: 0.9; }
  65% { transform: scale(0.96); opacity: 0.65; }
}

/* Portrait floating heart accents */
.floating-frame-heart {
  animation-name: heartFloat;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes heartFloat {
  0%, 100% { transform: translateY(0px) rotate(-6deg) scale(0.95); opacity: 0.62; }
  50% { transform: translateY(-10px) rotate(6deg) scale(1.12); opacity: 1; }
}

/* Subtle glass shimmer sweep across portrait every 7s */
.portrait-shimmer {
  background: linear-gradient(115deg, transparent 35%, rgba(255, 190, 205, 0.14) 50%, transparent 65%);
  transform: translateX(-140%);
  animation: glassShimmer 7s ease-in-out 3.1s infinite;
}

@keyframes glassShimmer {
  0%, 72% { transform: translateX(-140%); }
  100% { transform: translateX(140%); }
}

/* Row-by-row ASCII materialization sweep */
.ascii-materialize {
  animation: portraitSweep 2.05s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
}

@keyframes portraitSweep {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0% 0); }
}

.ascii-scanline {
  background: linear-gradient(90deg, transparent, #f4728a 25%, #fdf2f4 50%, #f4728a 75%, transparent);
  box-shadow: 0 0 24px 6px rgba(230, 57, 86, 0.62);
  animation: scanDown 2.05s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
}

@keyframes scanDown {
  0% { top: -2%; opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 0.92; }
  100% { top: 102%; opacity: 0; }
}

/* Soft beating heart icon */
.heart-beat {
  animation: gentleBeat 1.8s ease-in-out infinite;
}

@keyframes gentleBeat {
  0%, 100% { transform: scale(1); }
  14% { transform: scale(1.22); }
  28% { transform: scale(1); }
  42% { transform: scale(1.18); }
  62% { transform: scale(1); }
}

/* Peripheral 31 stars & mini hearts */
.intro-star:not(.no-anim) {
  animation: starTwinkle 2.8s ease-in-out both;
}

.intro-star.is-active {
  transform: scale(1.7);
}

@keyframes starTwinkle {
  0% { opacity: 0; transform: scale(0.3); }
  45% { opacity: 0.95; transform: scale(1.15); }
  100% { opacity: 0.72; transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .intro-aurora,
  .intro-ecg-wrap,
  .intro-ecg-path,
  .portrait-aura,
  .floating-frame-heart,
  .portrait-shimmer,
  .ascii-materialize,
  .ascii-scanline,
  .heart-beat,
  .intro-star {
    animation: none;
  }
  .intro-ecg-wrap,
  .ascii-scanline,
  .portrait-shimmer {
    display: none;
  }
}
</style>
