export type Player = 0 | 1
type Pair = [number, number]

export type Match = {
  names: [string, string]
  first: Player
  best: 3 | 5 | 7
  swapped: boolean
  history: string
}
export const initial: Match = {
  names: ["", ""],
  first: 0,
  best: 5,
  swapped: false,
  history: "",
}

export function restore(raw: string | null): Match {
  if (!raw) return initial
  try {
    const match = JSON.parse(raw)
    if (
      Array.isArray(match?.names) &&
      match.names.length === 2 &&
      match.names.every(
        (s: unknown) => typeof s === "string" && s.length <= 32
      ) &&
      (match.first === 0 || match.first === 1) &&
      (match.best === 3 || match.best === 5 || match.best === 7) &&
      typeof match.swapped === "boolean" &&
      typeof match.history === "string" &&
      /^[01]*$/.test(match.history)
    )
      return match
  } catch {
    // Ignore a damaged tab session.
  }
  return initial
}

export function other(i: Player): Player {
  return i === 0 ? 1 : 0
}

// Replaying rally winners restores the service order and ends on undo.
export function score({ history, first, swapped, best }: Match) {
  const games: Pair[] = []
  const won: Pair = [0, 0]
  let points: Pair = [0, 0]
  let opener = first
  let winner: Player | null = null
  let changeEnds = false
  for (const rally of history) {
    const i = rally === "0" ? 0 : 1
    points[i]++
    changeEnds =
      games.length === best - 1 && points[i] === 5 && points[other(i)] < 5
    if (changeEnds) swapped = !swapped
    if (points[i] < 11 || points[i] - points[other(i)] < 2) continue
    games.push(points)
    won[i]++
    if (won[i] > best / 2) {
      winner = i
      break
    }
    points = [0, 0]
    opener = other(opener)
    swapped = !swapped
    changeEnds = true
  }
  const total = points[0] + points[1]
  const turns = total >= 20 ? total - 20 : Math.floor(total / 2)
  const server = turns % 2 === 0 ? opener : other(opener)
  const deuce = points[0] === points[1] && points[0] >= 10
  return { games, points, won, server, winner, swapped, changeEnds, deuce }
}
