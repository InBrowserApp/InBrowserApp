export type Team = 0 | 1
type Pair = [number, number]

export type Match = {
  names: [string, string]
  first: Team
  decider: Team | null
  best: 3 | 5
  swapped: boolean
  history: string
}

export const initial: Match = {
  names: ["", ""],
  first: 0,
  decider: null,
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
      (match.decider === null || match.decider === 0 || match.decider === 1) &&
      (match.best === 3 || match.best === 5) &&
      typeof match.swapped === "boolean" &&
      typeof match.history === "string" &&
      /^[01]*$/.test(match.history)
    )
      return match
  } catch {
    // Ignore damaged session data.
  }
  return initial
}

export function other(i: Team): Team {
  return i === 0 ? 1 : 0
}

// Replay winners in team order, independent of which court they occupied.
export function score({ history, first, decider, best, swapped }: Match) {
  const sets: Pair[] = []
  const won: Pair = [0, 0]
  let points: Pair = [0, 0]
  let server: Team | null = first
  let winner: Team | null = null
  let target = 25
  let change = false
  for (const rally of history) {
    const i = rally === "0" ? 0 : 1
    server = i
    points[i]++
    change = target === 15 && points[i] === 8 && points[other(i)] < 8
    if (change) swapped = !swapped
    if (points[i] < target || points[i] - points[other(i)] < 2) continue
    sets.push(points)
    won[i]++
    if (won[i] > best / 2) {
      winner = i
      break
    }
    points = [0, 0]
    if (sets.length === best - 1) {
      target = 15
      server = decider
    } else {
      server = sets.length % 2 ? other(first) : first
      swapped = !swapped
      change = true
    }
  }
  return { sets, points, won, winner, server, swapped, target, change }
}
