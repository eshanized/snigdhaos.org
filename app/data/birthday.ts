/**
 * Single source of truth for THE 31ST BOOT birthday experience (/31).
 *
 * Personalize the copy in BIRTHDAY_LETTER or individual wishes in BIRTHDAY_LIGHTS
 * without modifying any animation, layout, or timezone gating logic.
 */

export const BIRTHDAY_LAUNCH_UTC = '2026-12-30T18:00:00.000Z' as const
export const BIRTHDAY_LAUNCH_TIMESTAMP: number = Date.parse(BIRTHDAY_LAUNCH_UTC)
export const BIRTHDAY_END_UTC = '2026-12-31T18:00:00.000Z' as const
export const BIRTHDAY_END_TIMESTAMP: number = Date.parse(BIRTHDAY_END_UTC)
export const BIRTHDAY_CANONICAL_TIMEZONE = 'Asia/Dhaka' as const
export const BIRTHDAY_ROUTE_PATH = '/31' as const
export const BIRTHDAY_SOCIAL_IMAGE = '/artwork/31st-boot-og.png' as const

export const BIRTHDAY_EXPERIENCE = {
  code: 'BOOT 31',
  title: 'The 31st Boot',
  headline: 'Happy Birthday, Snigdha.',
  subtitle: 'Some names become more than names. They become the beginning of an entire universe.',
  description:
    'A special birthday session inside Snigdha OS — 31 lights, an ASCII portrait, and a permanent digital keepsake.',
  dhakaReferenceLabel: 'Bangladesh time',
} as const

export interface BirthdayLetterConfig {
  kicker: string
  heading: string
  salutation: string
  /**
   * Editable paragraphs. Replace or expand these lines to personalize the letter.
   * Keep the approved opening line intact if you want continuity with the reveal.
   */
  paragraphs: string[]
  closing: string
  signature: string
  note: string
}

export const BIRTHDAY_LETTER: BirthdayLetterConfig = {
  kicker: 'letter // editorial',
  heading: 'For the day that gives this system its name.',
  salutation: 'Snigdha,',
  paragraphs: [
    'Some names become more than names. They become the beginning of an entire universe.',
    'Today marks a single shared instant across the clock — midnight in Bangladesh, reflected differently on every horizon, yet arriving everywhere at once. Thirty-one quiet lights gather into one frame to hold that moment still.',
    'May the year ahead bring steady light, unhurried mornings, room to build what matters, and the calm certainty of being deeply appreciated.',
    'This page is built to stay. Long after the countdown reaches zero, it remains here as a quiet place to return to.',
  ],
  closing: 'With warmth,',
  signature: 'Snigdha OS',
  note: 'Editable letter content lives in app/data/birthday.ts (BIRTHDAY_LETTER).',
}

export type ConstellationRing = 'core' | 'inner' | 'outer'

export interface BirthdayLight {
  /** Ordinal index from 1 to 31. */
  id: number
  /** Two-digit display label, e.g. "01".."31". */
  code: string
  /** Normalized X coordinate inside the 960x600 constellation viewBox. */
  x: number
  /** Normalized Y coordinate inside the 960x600 constellation viewBox. */
  y: number
  /** Orbital layer for visual depth and harmonic lines. */
  ring: ConstellationRing
  /** Primary illumination color for the birthday love palette. */
  tone: 'crimson' | 'rose' | 'pearl'
  /** Short poetic title for the light. */
  label: string
  /** Careful, universal wish — no fabricated memories or events. */
  wish: string
}

export interface ConstellationEdge {
  from: number
  to: number
  layer: 'ring' | 'bridge'
}

export const CONSTELLATION_VIEWBOX = {
  width: 960,
  height: 600,
  cx: 480,
  cy: 300,
} as const

/**
 * Exact SVG path data from public/brand/snigdhaos.svg (viewBox -16 -16 288 288)
 * reused directly in the constellation centerpiece and offline PNG keepsake export.
 */
export const SNIGDHA_MARK_PATHS = [
  'm112.8 111.5q25.7 27 1.7 53.9-21.4 20.9-41.9 22.9c8.6-7.4 11-19.8 5.8-29.9q-26.1-27.2-39.2-47.7-15.1-39.6 40.9-53.8 9.4-15.5 91.4-55.6c15.4-4.4 31.8 2.8 38.9 17.2 7 14.4 2.8 31.8-10.2 41.3l-112.8 7.1q-1.9 20.7 25.4 44.6zm-35.5-43.4c-11.4 3.4-26.3 9.6-30.2 20.4-2 5.8-0.9 12.1 1.1 17.7 10.5 16.1 24.2 31.5 37.5 45.3l1 1.1 0.7 1.3c2.8 5.5 4 11.5 3.7 17.4 6-3.7 11.4-8.2 16.2-12.8 12.4-14.2 11.3-26.2-1.5-39.8-14.4-12.7-29.3-30.2-28.5-50.6zm124.1-45.1c-4.8-9.8-15.8-14.9-26.4-12.3-20.9 10.3-42.3 21.1-62.1 33.2-3.7 2.2-12.5 7.7-18.6 12.5l102.1-6.4c7.4-6.8 9.5-17.8 5-27z',
  'm143.8 144.3q-25.7-26.9-1.8-53.9 21.5-20.8 42-22.8c-8.6 7.4-11 19.7-5.9 29.8q26.2 27.2 39.3 47.8 15 39.6-40.9 53.7-9.4 15.5-91.5 55.7c-15.4 4.4-31.7-2.9-38.8-17.3-7-14.4-2.8-31.7 10.1-41.3l112.8-7.1q2-20.7-25.3-44.6zm35.5 43.5c11.4-3.4 26.3-9.6 30.2-20.5 2-5.7 0.9-12-1.2-17.6-10.4-16.1-24.2-31.5-37.4-45.4l-1.1-1-0.6-1.3c-2.8-5.5-4-11.5-3.8-17.4-5.9 3.6-11.4 8.2-16.1 12.8-12.5 14.1-11.3 26.2 1.4 39.7 14.5 12.7 29.4 30.3 28.6 50.7zm-124.1 45.1c4.8 9.7 15.8 14.8 26.3 12.2 20.9-10.2 42.3-21 62.2-33.1 3.7-2.2 12.5-7.7 18.5-12.6l-102 6.5c-7.4 6.8-9.5 17.8-5 27z',
] as const

interface RawNodeMeta {
  label: string
  wish: string
  tone: BirthdayLight['tone']
}

const LIGHT_COPY: readonly RawNodeMeta[] = [
  // Core ring (1-7)
  { label: 'Quiet Beginning', tone: 'pearl', wish: 'May this new year open gently, with peace that stays longer than the noise.' },
  { label: 'Clear Horizon', tone: 'rose', wish: 'May every path you choose feel clear, unhurried, and unmistakably yours.' },
  { label: 'Steady Signal', tone: 'crimson', wish: 'May you always trust the quiet clarity of your own judgment.' },
  { label: 'First Warmth', tone: 'rose', wish: 'May ordinary mornings surprise you with small reasons to smile.' },
  { label: 'Soft Courage', tone: 'crimson', wish: 'May you have calm strength for every bold step ahead.' },
  { label: 'True North', tone: 'pearl', wish: 'May the things that matter most remain close and uncomplicated.' },
  { label: 'Light Within', tone: 'rose', wish: 'May you never forget how bright a room becomes simply through presence.' },

  // Inner harmonic ring (8-19)
  { label: 'Unhurried Time', tone: 'crimson', wish: 'May you always find hours that belong completely to rest and wonder.' },
  { label: 'Honest Joy', tone: 'rose', wish: 'May your laughter come easily and echo in places that feel like home.' },
  { label: 'Kind Seasons', tone: 'crimson', wish: 'May the coming seasons treat your heart with patience and grace.' },
  { label: 'Deep Roots', tone: 'pearl', wish: 'May you feel grounded even when everything around you is changing.' },
  { label: 'Open Skies', tone: 'rose', wish: 'May curiosity keep leading you toward ideas worth chasing.' },
  { label: 'Gentle Focus', tone: 'crimson', wish: 'May your work bring pride without ever taking away your calm.' },
  { label: 'Bright Detail', tone: 'rose', wish: 'May you keep noticing the subtle beauty most people rush past.' },
  { label: 'Graceful Turn', tone: 'crimson', wish: 'May every transition carry you somewhere wiser and kinder.' },
  { label: 'Safe Harbor', tone: 'pearl', wish: 'May you always have people and places where you can simply exhale.' },
  { label: 'Rising Tide', tone: 'rose', wish: 'May good news arrive quietly, steadily, and right on time.' },
  { label: 'Warm Measure', tone: 'crimson', wish: 'May generosity return to you in unexpected and lasting ways.' },
  { label: 'Still Water', tone: 'rose', wish: 'May your mind find stillness whenever the days grow heavy.' },

  // Outer meridian ring (20-31)
  { label: 'Distant Glow', tone: 'crimson', wish: 'May your hopes stay luminous across every distance and timezone.' },
  { label: 'Fresh Page', tone: 'rose', wish: 'May this chapter leave generous space for stories not yet written.' },
  { label: 'Patient Bloom', tone: 'crimson', wish: 'May every quiet effort you plant grow into something enduring.' },
  { label: 'Silver Lining', tone: 'pearl', wish: 'May even difficult days reveal something honest and protective.' },
  { label: 'Calm Ambition', tone: 'rose', wish: 'May you reach heights that feel deeply fulfilling, not merely impressive.' },
  { label: 'Shared Laughter', tone: 'crimson', wish: 'May the year be filled with conversations that make time disappear.' },
  { label: 'Evening Peace', tone: 'rose', wish: 'May your nights bring genuine rest and lighter tomorrows.' },
  { label: 'Creative Spark', tone: 'crimson', wish: 'May imagination keep offering fresh ways to shape the world around you.' },
  { label: 'Lasting Wonder', tone: 'pearl', wish: 'May familiarity never dull your sense of awe.' },
  { label: 'Clear Voice', tone: 'rose', wish: 'May your voice always be heard with respect and care.' },
  { label: 'Bright Return', tone: 'crimson', wish: 'May every wish you keep softly find its way back to you.' },
  { label: 'Midnight Star', tone: 'rose', wish: 'May this thirty-first light shine long after midnight — Happy Birthday, Snigdha.' },
] as const

function roundCoord(value: number): number {
  return Math.round(value * 10) / 10
}

function buildConstellationLights(): BirthdayLight[] {
  const { cx, cy } = CONSTELLATION_VIEWBOX
  const lights: BirthdayLight[] = []

  // Core ring: 7 lights framing the Snigdha OS mark
  for (let i = 0; i < 7; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / 7
    const rx = 128 + (i % 2 === 0 ? 10 : -8)
    const ry = 92 + (i % 2 === 0 ? 6 : -6)
    const meta = LIGHT_COPY[i]!
    lights.push({
      id: i + 1,
      code: String(i + 1).padStart(2, '0'),
      x: roundCoord(cx + Math.cos(angle) * rx),
      y: roundCoord(cy + Math.sin(angle) * ry),
      ring: 'core',
      tone: meta.tone,
      label: meta.label,
      wish: meta.wish,
    })
  }

  // Inner harmonic ring: 12 lights arranged along a subtle elliptical wave
  for (let i = 0; i < 12; i++) {
    const angle = -Math.PI / 2 + Math.PI / 12 + (i * Math.PI * 2) / 12
    const wave = Math.sin(i * 1.5) * 14
    const rx = 258 + wave
    const ry = 172 + wave * 0.55
    const meta = LIGHT_COPY[7 + i]!
    lights.push({
      id: 8 + i,
      code: String(8 + i).padStart(2, '0'),
      x: roundCoord(cx + Math.cos(angle) * rx),
      y: roundCoord(cy + Math.sin(angle) * ry),
      ring: 'inner',
      tone: meta.tone,
      label: meta.label,
      wish: meta.wish,
    })
  }

  // Outer meridian ring: 12 lights forming celestial balance across the frame
  for (let i = 0; i < 12; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / 12
    const wave = Math.cos(i * 2) * 18
    const rx = 392 + wave
    const ry = 236 + Math.sin(i * 2) * 14
    const meta = LIGHT_COPY[19 + i]!
    lights.push({
      id: 20 + i,
      code: String(20 + i).padStart(2, '0'),
      x: roundCoord(cx + Math.cos(angle) * rx),
      y: roundCoord(cy + Math.sin(angle) * ry),
      ring: 'outer',
      tone: meta.tone,
      label: meta.label,
      wish: meta.wish,
    })
  }

  return lights
}

function buildConstellationEdges(): ConstellationEdge[] {
  const edges: ConstellationEdge[] = []

  // Core ring cycle (1..7)
  for (let i = 0; i < 7; i++) {
    edges.push({ from: i + 1, to: ((i + 1) % 7) + 1, layer: 'ring' })
  }

  // Inner ring cycle (8..19)
  for (let i = 0; i < 12; i++) {
    edges.push({ from: 8 + i, to: 8 + ((i + 1) % 12), layer: 'ring' })
  }

  // Outer ring partial harmonic arcs (avoid visual clutter)
  for (let i = 0; i < 12; i++) {
    if (i % 3 !== 2) {
      edges.push({ from: 20 + i, to: 20 + ((i + 1) % 12), layer: 'ring' })
    }
  }

  // Delicate radial bridges linking core -> inner -> outer
  const coreToInner: ReadonlyArray<readonly [number, number]> = [
    [1, 8],
    [2, 10],
    [3, 12],
    [4, 14],
    [5, 16],
    [6, 17],
    [7, 19],
  ]
  for (const [from, to] of coreToInner) {
    edges.push({ from, to, layer: 'bridge' })
  }

  const innerToOuter: ReadonlyArray<readonly [number, number]> = [
    [8, 20],
    [10, 22],
    [12, 24],
    [14, 26],
    [16, 28],
    [18, 30],
    [19, 31],
  ]
  for (const [from, to] of innerToOuter) {
    edges.push({ from, to, layer: 'bridge' })
  }

  return edges
}

export const BIRTHDAY_LIGHTS: readonly BirthdayLight[] = buildConstellationLights()
export const CONSTELLATION_EDGES: readonly ConstellationEdge[] = buildConstellationEdges()

export const LIGHT_TONE_HEX: Record<BirthdayLight['tone'], string> = {
  crimson: '#E63956',
  rose: '#F4728A',
  pearl: '#FDF2F4',
}

export const BIRTHDAY_LIGHT_COUNT = BIRTHDAY_LIGHTS.length
