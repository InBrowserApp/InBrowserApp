export const PITCH_WIDTH = 105
export const PITCH_HEIGHT = 68
export const PADDING = 4
export const BOARD_WIDTH = PITCH_WIDTH + 2 * PADDING
export const BOARD_HEIGHT = PITCH_HEIGHT + 2 * PADDING
export const MIN_ARROW_LENGTH = 1.5

export type Point = { x: number; y: number }
export type Team = "home" | "away"
export type MarkerKind = Team | "ball"
export type ArrowKind = "run" | "pass"
export type Mode = "move" | MarkerKind | ArrowKind
export type Marker = { id: number; point: Point } & (
  | { kind: Team; number: number }
  | { kind: "ball" }
)
export type Arrow = { id: number; kind: ArrowKind; from: Point; to: Point }
export type Board = { markers: Marker[]; arrows: Arrow[] }

export const EMPTY: Board = { markers: [], arrows: [] }

export function isArrowMode(mode: Mode): mode is ArrowKind {
  return mode === "run" || mode === "pass"
}

export function clampPoint({ x, y }: Point): Point {
  return {
    x: Math.max(0, Math.min(PITCH_WIDTH, x)),
    y: Math.max(0, Math.min(PITCH_HEIGHT, y)),
  }
}

export function boardPoint(
  client: Point,
  box: { left: number; top: number; width: number; height: number }
): Point {
  return {
    x: ((client.x - box.left) * BOARD_WIDTH) / box.width - PADDING,
    y: ((client.y - box.top) * BOARD_HEIGHT) / box.height - PADDING,
  }
}

export function moveMarker(board: Board, id: number, point: Point): Board {
  const marker = board.markers.find((item) => item.id === id)
  if (!marker) return board
  const next = clampPoint(point)
  if (next.x === marker.point.x && next.y === marker.point.y) return board
  return {
    ...board,
    markers: board.markers.map((item) =>
      item.id === id ? { ...item, point: next } : item
    ),
  }
}

export function placeMarker(
  board: Board,
  id: number,
  kind: MarkerKind,
  point: Point
): Board {
  const next = clampPoint(point)
  let marker: Marker
  if (kind === "ball") {
    const ball = board.markers.find((item) => item.kind === "ball")
    if (ball) return moveMarker(board, ball.id, next)
    marker = { id, kind, point: next }
  } else {
    const numbers = new Set(
      board.markers.flatMap((item) => (item.kind === kind ? [item.number] : []))
    )
    let number = 1
    while (numbers.has(number)) number++
    marker = { id, kind, number, point: next }
  }
  return { ...board, markers: [...board.markers, marker] }
}

export function addArrow(board: Board, arrow: Arrow): Board {
  const from = clampPoint(arrow.from)
  const to = clampPoint(arrow.to)
  if (Math.hypot(from.x - to.x, from.y - to.y) < MIN_ARROW_LENGTH) return board
  return { ...board, arrows: [...board.arrows, { ...arrow, from, to }] }
}

export function removeItem(board: Board, id: number): Board {
  const markers = board.markers.filter((item) => item.id !== id)
  const arrows = board.arrows.filter((item) => item.id !== id)
  return markers.length === board.markers.length &&
    arrows.length === board.arrows.length
    ? board
    : { markers, arrows }
}

export function hitArrow(arrows: Arrow[], point: Point, tolerance: number) {
  let nearest: Arrow | undefined
  let bestDistance = Infinity
  for (let index = arrows.length - 1; index >= 0; index--) {
    const arrow = arrows[index]!
    const { from, to } = arrow
    const dx = to.x - from.x
    const dy = to.y - from.y
    const projection =
      ((point.x - from.x) * dx + (point.y - from.y) * dy) / (dx * dx + dy * dy)
    const t = Math.max(0, Math.min(1, projection))
    const distance = Math.hypot(
      point.x - from.x - t * dx,
      point.y - from.y - t * dy
    )
    if (distance <= tolerance && distance < bestDistance) {
      nearest = arrow
      bestDistance = distance
    }
  }
  return nearest
}

const home = [
  [8, 34],
  [23, 9],
  [23, 25],
  [23, 43],
  [23, 59],
  [38, 17],
  [39, 34],
  [38, 51],
  [52, 9],
  [52, 34],
  [52, 59],
] as const
const away = [
  [97, 34],
  [83, 9],
  [83, 25],
  [83, 43],
  [83, 59],
  [70, 9],
  [70, 25],
  [70, 43],
  [70, 59],
  [60, 23],
  [60, 45],
] as const

export const EXAMPLE: Board = {
  markers: [
    ...home.map(([x, y], index): Marker => ({
      id: index + 1,
      kind: "home",
      number: index + 1,
      point: { x, y },
    })),
    ...away.map(([x, y], index): Marker => ({
      id: home.length + index + 1,
      kind: "away",
      number: index + 1,
      point: { x, y },
    })),
    { id: 23, kind: "ball", point: { x: 45, y: 34 } },
  ],
  arrows: [
    { id: 24, kind: "pass", from: { x: 45, y: 36 }, to: { x: 51, y: 55 } },
    { id: 25, kind: "run", from: { x: 55, y: 59 }, to: { x: 66, y: 54 } },
  ],
}
