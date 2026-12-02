import { equipment, type Equipment } from "./equipment"

export const width = 720
export const height = 420
export type Point = { x: number; y: number }
export type Item = Point & {
  id: number
  kind: Equipment
  angle: number
  label: string
}
export type Diagram = readonly Item[]

export function size({ kind, angle }: Pick<Item, "kind" | "angle">) {
  const shape = equipment[kind]
  return angle % 180 === 0
    ? { width: shape.width, height: shape.height }
    : { width: shape.height, height: shape.width }
}

export function place(item: Item, point: Point): Item {
  const bounds = size(item)
  const marginX = bounds.width / 2 + 12
  const marginY = bounds.height / 2 + 12
  const x = Math.round(Math.max(marginX, Math.min(width - marginX, point.x)))
  const y = Math.round(
    Math.max(marginY, Math.min(height - marginY - 23, point.y))
  )
  return x === item.x && y === item.y ? item : { ...item, x, y }
}

export function rotate(item: Item) {
  return place({ ...item, angle: (item.angle + 90) % 360 }, item)
}

const spawnPositions = [
  { x: width / 2, y: height / 2 },
  { x: 160, y: height / 2 },
  { x: 560, y: height / 2 },
  { x: 160, y: 115 },
  { x: 560, y: 115 },
  { x: 160, y: 307 },
  { x: 560, y: 307 },
]

export function addEquipment(diagram: Diagram, kind: Equipment): Item {
  const id =
    diagram.reduce((highest, item) => Math.max(highest, item.id), 0) + 1
  const item = { id, kind, angle: 0, x: 0, y: 0, label: "" }
  const candidates = spawnPositions.map((point) => place(item, point))
  return (
    candidates.find((candidate) =>
      diagram.every(
        (existing) =>
          Math.hypot(existing.x - candidate.x, existing.y - candidate.y) >= 84
      )
    ) ?? candidates[0]!
  )
}

export function replaceItem(diagram: Diagram, item: Item): Diagram {
  return diagram.map((entry) => (entry.id === item.id ? item : entry))
}

function setup(
  vessel: "funnel" | "burette",
  vesselY: number,
  clampY: number
): Diagram {
  return [
    { id: 1, kind: "stand", x: 328, y: 200, angle: 0, label: "" },
    { id: 2, kind: "clamp", x: 357, y: clampY, angle: 0, label: "" },
    { id: 3, kind: vessel, x: 428, y: vesselY, angle: 0, label: "" },
    { id: 4, kind: "flask", x: 428, y: 294, angle: 0, label: "" },
  ]
}

export const templates = {
  filtration: setup("funnel", 193, 189),
  titration: setup("burette", 137, 121),
}
