export const presets = {
  bed: [150, 200],
  sofa: [200, 90],
  desk: [112, 60],
  table: [120, 75],
  wardrobe: [101, 58],
  custom: [80, 80],
} as const

export type Preset = keyof typeof presets
export type Point = { x: number; y: number }
export type Size = { width: number; depth: number }
export type Rectangle = Point & Size
export type Furniture = Rectangle & {
  id: number
  preset: Preset
  name?: string
}

export const walls = ["top", "right", "bottom", "left"] as const
export type Door = {
  wall: (typeof walls)[number]
  offset: number
  width: number
  hinge: "start" | "end"
}

export const exampleRoom: Size = { width: 450, depth: 350 }
export const exampleDoor: Door = {
  wall: "bottom",
  offset: 25,
  width: 90,
  hinge: "start",
}
export const exampleWalkway: Rectangle = {
  x: 200,
  y: 180,
  width: 85,
  depth: 140,
}

export function furniture(
  id: number,
  preset: Preset,
  x: number,
  y: number
): Furniture {
  const [width, depth] = presets[preset]
  return { id, preset, x, y, width, depth }
}

export const exampleFurniture = [
  furniture(1, "bed", 32, 25),
  furniture(2, "desk", 306, 24),
  furniture(3, "wardrobe", 319, 252),
]

export function fitDoor(room: Size, door: Door): Door {
  const length =
    door.wall === "top" || door.wall === "bottom" ? room.width : room.depth
  const width = Math.min(door.width, length)
  return { ...door, width, offset: Math.min(door.offset, length - width) }
}

export function doorFrame(room: Size, door: Door) {
  const { wall, width, offset, hinge } = fitDoor(room, door)
  const along = offset + (hinge === "end" ? width : 0)
  const swing = hinge === "end" ? -1 : 1

  switch (wall) {
    case "top":
      return {
        x: along,
        y: 0,
        acrossX: swing,
        acrossY: 0,
        insideX: 0,
        insideY: 1,
        width,
      }
    case "right":
      return {
        x: room.width,
        y: along,
        acrossX: 0,
        acrossY: swing,
        insideX: -1,
        insideY: 0,
        width,
      }
    case "bottom":
      return {
        x: along,
        y: room.depth,
        acrossX: swing,
        acrossY: 0,
        insideX: 0,
        insideY: -1,
        width,
      }
    case "left":
      return {
        x: 0,
        y: along,
        acrossX: 0,
        acrossY: swing,
        insideX: 1,
        insideY: 0,
        width,
      }
  }
}

// Measurements are stored in centimeters. Treat rounding from unit conversion as contact.
function before(a: number, b: number) {
  return b - a > 1e-7
}

function overlaps(a: Rectangle, b: Rectangle) {
  return (
    before(a.x, b.x + b.width) &&
    before(b.x, a.x + a.width) &&
    before(a.y, b.y + b.depth) &&
    before(b.y, a.y + a.depth)
  )
}

function outside(item: Rectangle, room: Size) {
  return (
    before(item.x, 0) ||
    before(item.y, 0) ||
    before(room.width, item.x + item.width) ||
    before(room.depth, item.y + item.depth)
  )
}

function blocksDoor(item: Rectangle, frame: ReturnType<typeof doorFrame>) {
  const x = item.x - frame.x
  const y = item.y - frame.y
  const u = x * frame.acrossX + y * frame.acrossY
  const v = x * frame.insideX + y * frame.insideY
  const oppositeU = u + item.width * frame.acrossX + item.depth * frame.acrossY
  const oppositeV = v + item.width * frame.insideX + item.depth * frame.insideY
  // In the door's local coordinates the swing is the positive quarter disk.
  if (!before(0, Math.max(u, oppositeU)) || !before(0, Math.max(v, oppositeV)))
    return false

  return before(
    Math.hypot(
      Math.max(0, Math.min(u, oppositeU)),
      Math.max(0, Math.min(v, oppositeV))
    ),
    frame.width
  )
}

export type Issue =
  | { kind: "outside" | "doorBlocked" | "walkwayBlocked"; item: Furniture }
  | { kind: "overlap"; item: Furniture; other: Furniture }
  | { kind: "walkwayOutside" }
  | { kind: "doorHitsWall" }
  | { kind: "doorOverWalkway" }

export function layoutIssues(
  room: Size,
  items: Furniture[],
  door: Door | null,
  walkway: Rectangle | null
): Issue[] {
  const issues: Issue[] = []
  const frame = door && doorFrame(room, door)
  if (
    frame &&
    before(frame.insideX === 0 ? room.depth : room.width, frame.width)
  ) {
    issues.push({ kind: "doorHitsWall" })
  }
  if (frame && walkway && blocksDoor(walkway, frame)) {
    issues.push({ kind: "doorOverWalkway" })
  }
  if (walkway && outside(walkway, room)) issues.push({ kind: "walkwayOutside" })
  items.forEach((item, index) => {
    if (outside(item, room)) issues.push({ kind: "outside", item })
    if (frame && blocksDoor(item, frame))
      issues.push({ kind: "doorBlocked", item })
    if (walkway && overlaps(item, walkway))
      issues.push({ kind: "walkwayBlocked", item })
    for (const other of items.slice(0, index)) {
      if (overlaps(item, other)) issues.push({ kind: "overlap", item, other })
    }
  })
  return issues
}
