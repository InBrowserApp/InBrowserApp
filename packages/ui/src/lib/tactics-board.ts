export const MIN_ARROW_LENGTH = 1.5

export type Point = { x: number; y: number }
export type BoardDimensions = { width: number; height: number; padding: number }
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

export function boardSize({ width, height, padding }: BoardDimensions) {
  return { width: width + 2 * padding, height: height + 2 * padding }
}

export function clampPoint(
  { x, y }: Point,
  dimensions: BoardDimensions
): Point {
  return {
    x: Math.max(0, Math.min(dimensions.width, x)),
    y: Math.max(0, Math.min(dimensions.height, y)),
  }
}

export function boardPoint(
  client: Point,
  box: { left: number; top: number; width: number; height: number },
  dimensions: BoardDimensions
): Point {
  const { width, height } = boardSize(dimensions)
  return {
    x: ((client.x - box.left) * width) / box.width - dimensions.padding,
    y: ((client.y - box.top) * height) / box.height - dimensions.padding,
  }
}

export function moveMarker(
  board: Board,
  id: number,
  point: Point,
  dimensions: BoardDimensions
): Board {
  const marker = board.markers.find((item) => item.id === id)
  if (!marker) return board
  const next = clampPoint(point, dimensions)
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
  point: Point,
  dimensions: BoardDimensions
): Board {
  const next = clampPoint(point, dimensions)
  let marker: Marker
  if (kind === "ball") {
    const ball = board.markers.find((item) => item.kind === "ball")
    if (ball) return moveMarker(board, ball.id, next, dimensions)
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

export function addArrow(
  board: Board,
  arrow: Arrow,
  dimensions: BoardDimensions
): Board {
  const from = clampPoint(arrow.from, dimensions)
  const to = clampPoint(arrow.to, dimensions)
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

export function exampleBoard(
  home: readonly (readonly [number, number])[],
  away: readonly (readonly [number, number])[],
  ball: Point,
  arrows: Omit<Arrow, "id">[]
): Board {
  return {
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
      { id: home.length + away.length + 1, kind: "ball", point: ball },
    ],
    arrows: arrows.map((arrow, index) => ({
      ...arrow,
      id: home.length + away.length + 2 + index,
    })),
  }
}
