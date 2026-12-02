import type English from "./messages/en.json"

export type Messages = Omit<typeof English, "article">
export type Preset = keyof Messages["presets"]
export type Equipment = keyof Messages["equipment"]
export type Role = keyof Messages["roles"]
export type Point = Readonly<{ x: number; y: number }>
export type Item = Point &
  Readonly<{
    id: number
    kind: Equipment
    angle: number
    role?: Role
    label?: string
  }>
export type Diagram = readonly Item[]

export const WIDTH = 640
export const HEIGHT = 416

const portrait: Diagram = [
  { id: 1, kind: "camera", x: 320, y: 346, angle: 0 },
  { id: 2, kind: "subject", x: 320, y: 204, angle: 0 },
  { id: 3, kind: "softbox", role: "key", x: 172, y: 273, angle: 65 },
  { id: 4, kind: "backdrop", x: 320, y: 76, angle: 0 },
]
export const presets: Record<Preset, Diagram> = {
  threePoint: [
    ...portrait,
    { id: 5, kind: "softbox", role: "fill", x: 474, y: 264, angle: 292 },
    { id: 6, kind: "light", role: "rim", x: 460, y: 116, angle: 238 },
  ],
  oneLight: portrait,
  blank: [],
}

export function constrainPoint({ x, y }: Point): Point {
  return {
    x: Math.round(Math.max(27, Math.min(WIDTH - 27, x))),
    y: Math.round(Math.max(27, Math.min(HEIGHT - 52, y))),
  }
}

export function createItem(items: Diagram, kind: Equipment): Item {
  const id = Math.max(0, ...items.map((item) => item.id)) + 1
  // Fill the nearest open grid position so a new item does not hide an existing one.
  const positions = Array.from({ length: 35 }, (_, index) => ({
    x: 80 + (index % 7) * 80,
    y: 56 + Math.floor(index / 7) * 74,
  }))
  positions.sort(
    (a, b) =>
      Math.hypot(a.x - WIDTH / 2, a.y - HEIGHT / 2) -
      Math.hypot(b.x - WIDTH / 2, b.y - HEIGHT / 2)
  )
  const position = positions.find(({ x, y }) =>
    items.every((item) => Math.hypot(item.x - x, item.y - y) >= 58)
  ) ?? { x: WIDTH / 2, y: HEIGHT / 2 }
  return { id, kind, angle: 0, ...position }
}

export function itemLabel(item: Item, { roles, equipment }: Messages) {
  return (
    item.label?.trim() || (item.role ? roles[item.role] : equipment[item.kind])
  )
}

export function updateItem(
  items: Diagram,
  id: number,
  patch: Partial<Item>
): Diagram {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item))
}
