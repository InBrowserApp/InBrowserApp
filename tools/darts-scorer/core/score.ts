export type Leg = {
  start: 301 | 501
  solo: boolean
  names: [string, string]
  turns: (number | null)[]
}
export const initial: Leg = {
  start: 501,
  solo: false,
  names: ["", ""],
  turns: [],
}

const wedges = Array.from({ length: 20 }, (_, i) => 20 - i)
const doubles = new Map(wedges.map((n) => [2 * n, "D" + n]))
doubles.set(50, "50")
const hits = [
  ...wedges.map((n) => [n, "S" + n] as const),
  ...wedges.map((n) => [3 * n, "T" + n] as const),
  [25, "25"] as const,
  ...doubles,
]

// Keep the shortest route for each total. Prefer a single setup dart or a high treble.
export const checkout = new Map(doubles)
export const totals = new Set([0, ...hits.map(([score]) => score)])
for (let count = 2; count <= 3; count++) {
  const routes = [...checkout]
  const previous = [...totals]
  for (const [score, label] of hits) {
    for (const t of previous) totals.add(t + score)
    for (const [rest, route] of routes) {
      const sum = score + rest
      if (!checkout.has(sum)) checkout.set(sum, label + " → " + route)
    }
  }
}

export function outcome(remaining: number, score: number) {
  if (!totals.has(score)) return "invalid"
  if (score === remaining && checkout.has(score)) return "finish"
  return remaining - score < 2 ? "bust" : "score"
}

export function scoreboard(leg: Leg) {
  const scores: number[] = leg.solo ? [leg.start] : [leg.start, leg.start]
  const history = leg.turns.map((score, i) => {
    const player = i % scores.length
    const left = scores[player]! - (score ?? 0)
    scores[player] = left
    return { player, score, left }
  })
  const winner = scores.indexOf(0)
  return { scores, history, winner, active: leg.turns.length % scores.length }
}

export function restore(raw: string | null): Leg {
  if (!raw) return initial
  try {
    const leg = JSON.parse(raw)
    if (
      (leg.start !== 501 && leg.start !== 301) ||
      typeof leg.solo !== "boolean" ||
      !Array.isArray(leg.names) ||
      leg.names.length !== 2 ||
      !leg.names.every(
        (n: unknown) => typeof n === "string" && n.length <= 32
      ) ||
      !Array.isArray(leg.turns)
    )
      return initial
    const scores = [leg.start, leg.start]
    for (const [i, score] of leg.turns.entries()) {
      if (scores.includes(0)) return initial
      if (score === null) continue
      const player = leg.solo ? 0 : i % 2
      const result = outcome(scores[player], score)
      if (result === "invalid" || result === "bust") return initial
      scores[player] -= score
    }
    return leg
  } catch {
    return initial
  }
}
