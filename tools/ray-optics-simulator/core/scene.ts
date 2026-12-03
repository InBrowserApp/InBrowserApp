export const width = 800
export const height = 420

export type Point = { x: number; y: number }
export const kinds = [
  "ray",
  "beam",
  "point",
  "mirror",
  "converging",
  "diverging",
  "screen",
] as const
export type Kind = (typeof kinds)[number]
export type Part = Point & {
  id: number
  kind: Kind
  angle: number
  size: number
  focalLength: number
}
export type Scene = Part[]

const parts: Record<Kind, { x: number; size: number; angle: number }> = {
  ray: { x: 140, size: 0, angle: 0 },
  beam: { x: 140, size: 122, angle: 0 },
  point: { x: 140, size: 0, angle: 0 },
  mirror: { x: 405, size: 164, angle: -45 },
  converging: { x: 405, size: 200, angle: 0 },
  diverging: { x: 405, size: 200, angle: 0 },
  screen: { x: 656, size: 200, angle: 0 },
}

function part(id: number, kind: Kind, overrides: Partial<Part> = {}): Part {
  return { id, kind, y: 210, focalLength: 164, ...parts[kind], ...overrides }
}

export const examples = {
  focus: [part(1, "beam"), part(2, "converging"), part(3, "screen")],
  reflect: [
    part(1, "ray", { x: 145, y: 112, angle: -20 }),
    part(2, "mirror", { x: 420, y: 212, angle: 35 }),
  ],
  spread: [part(1, "beam"), part(2, "diverging")],
  relay: [
    part(1, "beam", { x: 96, size: 104 }),
    part(2, "converging", { x: 260, focalLength: 115 }),
    part(3, "converging", { x: 490, focalLength: 115 }),
    part(4, "screen", { x: 700 }),
  ],
  blank: [],
} satisfies Record<string, Scene>

export function movePart(item: Part, point: Point): Part {
  const x = Math.round(Math.max(20, Math.min(width - 20, point.x)))
  const y = Math.round(Math.max(20, Math.min(height - 20, point.y)))
  return x === item.x && y === item.y ? item : { ...item, x, y }
}

export function addPart(scene: Scene, kind: Kind): Part {
  const id = Math.max(0, ...scene.map((item) => item.id)) + 1
  const base = part(id, kind)
  const offsets = [0, 30, -30, 60, -60, 90, -90, 120, -120]
  for (const dy of offsets) {
    for (const dx of offsets) {
      const x = base.x + dx
      const y = base.y + dy
      if (!scene.some((item) => Math.hypot(item.x - x, item.y - y) < 30)) {
        return { ...base, x, y }
      }
    }
  }
  return base
}

export function isLens(kind: Kind) {
  return kind === "converging" || kind === "diverging"
}
