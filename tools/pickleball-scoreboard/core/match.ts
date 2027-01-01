export type Player = 0 | 1
export const targets = [11, 15, 21] as const

export type Match = {
  names: [string, string]
  first: Player
  target: (typeof targets)[number]
  doubles: boolean
  swapped: boolean
  history: string
}
export const initial: Match = {
  names: ["", ""],
  first: 0,
  target: 11,
  doubles: true,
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
      targets.includes(match.target) &&
      typeof match.doubles === "boolean" &&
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

// Replay rally winners so undo restores even a change of serve without a point.
export function score({ history, first, target, doubles }: Match) {
  const points: [number, number] = [0, 0]
  let server = first
  // The opening team has only one server, starting on the right at 0-0-2.
  let second = doubles
  let right = true
  let winner: Player | null = null
  for (const rally of history) {
    if (Number(rally) === server) {
      points[server]++
      if (
        points[server] >= target &&
        points[server] - points[other(server)] >= 2
      ) {
        winner = server
        break
      }
      right = !right
    } else if (doubles && !second) {
      second = true
      right = !right
    } else {
      server = other(server)
      second = false
      right = doubles || points[server] % 2 === 0
    }
  }
  const call = [points[server], points[other(server)]]
  if (doubles) call.push(second ? 2 : 1)
  return { points, server, right, winner, call: call.join("-") }
}
