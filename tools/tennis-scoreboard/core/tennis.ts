export type Player = 0 | 1
type Pair = [number, number]
type SetScore = { games: Pair; breaker: Pair | null }

export type Match = {
  names: [string, string]
  first: Player
  swapped: boolean
  history: string
}
export const initial: Match = {
  names: ["", ""],
  first: 0,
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

// Replay point winners so undo also restores completed sets and the next server.
export function score(history: string, first: Player) {
  const sets: SetScore[] = []
  const won: Pair = [0, 0]
  let games: Pair = [0, 0],
    points: Pair = [0, 0]
  let server = first
  let winner: Player | null = null
  for (const point of history) {
    const i = point === "0" ? 0 : 1
    const tiebreak = games[0] === 6 && games[1] === 6
    points[i]++
    if (points[i] < (tiebreak ? 7 : 4) || points[i] - points[other(i)] < 2)
      continue

    games[i]++
    server = other(server)
    if (tiebreak || (games[i] >= 6 && games[i] - games[other(i)] >= 2)) {
      sets.push({ games, breaker: tiebreak ? points : null })
      won[i]++
      if (won[i] === 2) {
        winner = i
        points = [0, 0]
        break
      }
      games = [0, 0]
    }
    points = [0, 0]
  }
  if (winner === null) sets.push({ games, breaker: null })
  const tiebreak = games[0] === 6 && games[1] === 6
  // The opening server takes one point, then each player serves twice.
  if (tiebreak && Math.ceil((points[0] + points[1]) / 2) % 2 === 1)
    server = other(server)
  const deuce = !tiebreak && points[0] === points[1] && points[0] >= 3
  const advantage: Player | null =
    !tiebreak && !deuce && Math.min(...points) >= 3
      ? points[0] > points[1]
        ? 0
        : 1
      : null
  return { sets, won, winner, server, points, tiebreak, deuce, advantage }
}
