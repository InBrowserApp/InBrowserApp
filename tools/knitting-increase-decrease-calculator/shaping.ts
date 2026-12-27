import { parseNumber } from "@workspace/localized-number"

export const example = { start: "60", goal: "70", edge: "0" }
export type Field = keyof typeof example

export function shape(start: number, goal: number, edge: number) {
  const changes = Math.abs(goal - start)
  const operation = goal > start ? "KFB" : "K2tog"
  const plain = start - 2 * edge - changes * (goal > start ? 1 : 2)
  const steps: string[] = []
  let used = 0
  // Round cumulative midpoints, so end gaps meet across a round.
  for (let i = 0; i < changes; i++) {
    const before = edge + Math.round((plain * (2 * i + 1)) / (2 * changes))
    const gap = before - used
    steps.push(gap ? `K${gap}, ${operation}` : operation)
    used = before
  }
  const tail = plain + 2 * edge - used
  if (tail) steps.push(`K${tail}`)
  const groups: string[] = []
  for (let i = 0; i < steps.length;) {
    let end = i + 1
    while (end < steps.length && steps[end] === steps[i]) end++
    groups.push(end - i === 1 ? steps[i]! : `[${steps[i]}] × ${end - i}`)
    i = end
  }
  return { start, goal, edge, changes, steps, pattern: groups.join(", ") }
}

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "count" | "edgeError" | "edges" | "range">
  > = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    const border = key === "edge"
    if (!raw) return border ? 0 : undefined
    if (/^\p{Nd}{1,5}$/u.test(raw)) {
      const n = parseNumber(raw, lang)
      if (
        n.kind === "valid" &&
        (border ? n.value <= 5000 : n.value > 0 && n.value <= 10000)
      )
        return n.value
    }
    errors[key] = border ? "edgeError" : "count"
    return undefined
  }
  const start = read("start"),
    goal = read("goal"),
    edge = read("edge")
  if (start === undefined || edge === undefined) return { errors }
  const active = start - 2 * edge
  if (active < 0) {
    errors.edge = "edges"
    return { errors }
  }
  if (goal === undefined) return { errors }
  const low = start - Math.floor(active / 2),
    high = Math.min(10000, start + active)
  if (goal < low || goal > high) {
    errors.goal = "range"
    const f = new Intl.NumberFormat(lang, { useGrouping: false }).format
    return { errors, range: f(low) + "–" + f(high) }
  }
  return { errors, plan: shape(start, goal, edge) }
}
