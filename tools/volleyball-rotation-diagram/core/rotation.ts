export const POSITIONS = [1, 2, 3, 4, 5, 6] as const
export type Position = (typeof POSITIONS)[number]
export type Lineup = Record<Position, string>
export type Rotation = { number: Position; players: string[] }

export const EMPTY_LINEUP: Lineup = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "" }
export const COURT_ROWS = [
  { row: "front", positions: [4, 3, 2] },
  { row: "back", positions: [5, 6, 1] },
] as const

export function createRotations(lineup: Lineup): Rotation[] {
  const players = POSITIONS.map(
    (position) => lineup[position].trim() || `#${position}`
  )
  return POSITIONS.map((number, offset) => ({
    number,
    // The player in slot 2 moves into slot 1, and slot 1 wraps to slot 6.
    players: [...players.slice(offset), ...players.slice(0, offset)],
  }))
}

export function nextRotation(current: Position): Position {
  return POSITIONS[current % POSITIONS.length]!
}
