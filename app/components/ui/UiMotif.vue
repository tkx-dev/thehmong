<script setup lang="ts">
/**
 * Decorative line motifs inspired by paj ntaub (Hmong textile) needlework,
 * drawn as fine single-colour strokes. Purely ornamental: always aria-hidden,
 * never used to carry meaning. Colour comes from `currentColor`
 * (use `text-ornament`); size from the class the parent passes.
 *
 * - snail:         square spiral inside a double diamond frame
 * - elephant-foot: four squared hooks turning around a centre
 * - star-flower:   eight-point star with an inner star and centre
 * - waves:         parallel flowing lines
 * - seed-row:      a line of diamond "seeds", for dividers
 */
export type MotifName = 'snail' | 'elephant-foot' | 'star-flower' | 'waves' | 'seed-row'

const props = withDefaults(defineProps<{
  name: MotifName
  /** Stroke width in viewBox units (the box is 200 wide). */
  strokeWidth?: number
  /** Draw the strokes in when the motif scrolls into view. */
  draw?: boolean
}>(), {
  strokeWidth: 1,
  draw: true
})

type Motif = { viewBox: string, paths: string[] }

/** Square spiral centred on (100, 100) and turned 45° so it sits in a diamond. */
function squareSpiral(step: number, segments: number): string {
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const
  // Offset by half a step so the finished spiral is centred on the origin.
  let x = -step / 2
  let y = -step / 2
  const points: Array<[number, number]> = [[x, y]]
  for (let i = 0; i < segments; i++) {
    const [dx, dy] = dirs[i % 4]!
    const len = Math.ceil((i + 1) / 2) * step
    x += dx * len
    y += dy * len
    points.push([x, y])
  }
  const r = Math.SQRT1_2
  return points
    .map(([px, py], i) => `${i ? 'L' : 'M'}${(100 + (px - py) * r).toFixed(2)} ${(100 + (px + py) * r).toFixed(2)}`)
    .join(' ')
}

function diamond(cx: number, cy: number, r: number): string {
  return `M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy}Z`
}

function wave(y: number, amplitude: number): string {
  let d = `M0 ${y} Q12.5 ${y - amplitude} 25 ${y}`
  for (let x = 50; x <= 200; x += 25) d += ` T${x} ${y}`
  return d
}

const motifs: Record<MotifName, () => Motif> = {
  'snail': () => ({
    viewBox: '0 0 200 200',
    paths: [
      diamond(100, 100, 96),
      diamond(100, 100, 86),
      squareSpiral(12, 15)
    ]
  }),
  'elephant-foot': () => {
    // One squared hook; the other three are quarter turns of it.
    const arm = 'M100 88 V36 H148 V76 H120 V56 H132'
    return {
      viewBox: '0 0 200 200',
      paths: [
        'M20 20 H180 V180 H20Z',
        diamond(100, 100, 12),
        ...[0, 90, 180, 270].map(deg => rotatePath(arm, deg))
      ]
    }
  },
  'star-flower': () => ({
    viewBox: '0 0 200 200',
    paths: [
      diamond(100, 100, 92),
      'M35 35 H165 V165 H35Z',
      diamond(100, 100, 52),
      'M63.2 63.2 H136.8 V136.8 H63.2Z',
      diamond(100, 100, 16),
      'M100 8 V184 M8 100 H192'
    ]
  }),
  'waves': () => ({
    viewBox: '0 0 200 140',
    paths: [20, 45, 70, 95, 120].map(y => wave(y, 9))
  }),
  'seed-row': () => ({
    viewBox: '0 0 240 24',
    paths: [
      'M0 12 H88',
      'M152 12 H240',
      diamond(100, 12, 6),
      diamond(120, 12, 10),
      diamond(120, 12, 3),
      diamond(140, 12, 6)
    ]
  })
}

/** Rotates an absolute M/L/H/V path around (100, 100), returning M/L only. */
function rotatePath(d: string, deg: number): string {
  const rad = (deg * Math.PI) / 180
  const cos = Math.round(Math.cos(rad))
  const sin = Math.round(Math.sin(rad))
  let x = 0
  let y = 0
  const out: string[] = []
  for (const [, cmd, args] of d.matchAll(/([MLHV])\s*([^MLHV]*)/g)) {
    const n = args!.trim().split(/[\s,]+/).map(Number)
    if (cmd === 'M' || cmd === 'L') [x, y] = [n[0]!, n[1]!]
    else if (cmd === 'H') x = n[0]!
    else y = n[0]!
    const rx = 100 + (x - 100) * cos - (y - 100) * sin
    const ry = 100 + (x - 100) * sin + (y - 100) * cos
    out.push(`${cmd === 'M' ? 'M' : 'L'}${rx} ${ry}`)
  }
  return out.join(' ')
}

const motif = computed(() => motifs[props.name]())
</script>

<template>
  <svg
    v-if="draw"
    v-reveal
    :viewBox="motif.viewBox"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="pointer-events-none select-none"
  >
    <path v-for="(d, i) in motif.paths" :key="i" :d="d" class="motif-stroke" pathLength="1" />
  </svg>
  <svg
    v-else
    :viewBox="motif.viewBox"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="pointer-events-none select-none"
  >
    <path v-for="(d, i) in motif.paths" :key="i" :d="d" />
  </svg>
</template>
