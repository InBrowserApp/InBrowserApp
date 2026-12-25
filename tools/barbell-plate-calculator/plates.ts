import { parseDecimalText } from "@workspace/localized-number"

export const sizes = {
  kg: [25, 20, 15, 10, 5, 2.5, 1.25],
  lb: [45, 35, 25, 10, 5, 2.5],
}
export type Unit = keyof typeof sizes
export type Setup = { target: string; bar: string; plates: number[] }
type Plan = {
  label: "exact" | "lighter" | "heavier"
  total: number
  side: number
  items: { weight: number; count: number }[]
}

export function calculate(setup: Setup, lang: string) {
  const errors: Partial<Record<"target" | "bar", "invalid" | "below">> = {}
  function read(key: "target" | "bar") {
    const raw = setup[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return
    if (
      parsed.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const n = Number(parsed.value)
      if (n > 0 && n <= 2000) return Math.round(n * 100)
    }
    errors[key] = "invalid"
    return undefined
  }
  const target = read("target")
  const bar = read("bar")
  const plans: Plan[] = []
  const { plates } = setup
  if (target && bar) {
    if (target < bar) errors.target = "below"
    else if (target === bar || plates.length)
      plans.push(...load(target, bar, plates))
  }
  return { errors, plans }
}

// Inputs are hundredths. All available pairs add multiples of 2.5.
function load(target: number, bar: number, plates: number[]): Plan[] {
  const goal = (target - bar) / 250
  const steps = plates.map((weight) => weight / 1.25)
  // Repeating the smallest pair guarantees a reachable upper neighbour.
  const limit = goal === 0 ? 0 : Math.ceil(goal) + Math.min(...steps)
  const count = Array<number>(limit + 1).fill(Infinity)
  const choice: number[] = []
  count[0] = 0
  // Prefer a smaller largest plate when two setups have the same count.
  for (const step of steps.sort((a, b) => a - b)) {
    for (let i = step; i <= limit; i++) {
      if (count[i - step]! + 1 < count[i]!) {
        count[i] = count[i - step]! + 1
        choice[i] = step
      }
    }
  }
  function plan(index: number, label: Plan["label"]): Plan {
    const groups = new Map<number, number>()
    for (let i = index; i > 0;) {
      const step = choice[i]!
      const weight = step * 1.25
      groups.set(weight, (groups.get(weight) ?? 0) + 1)
      i -= step
    }
    return {
      label,
      total: (bar + 250 * index) / 100,
      side: index * 1.25,
      items: Array.from(groups, ([weight, count]) => ({ weight, count })),
    }
  }
  if (Number.isFinite(count[goal])) return [plan(goal, "exact")]
  let lower = Math.floor(goal),
    upper = Math.ceil(goal)
  while (!Number.isFinite(count[lower])) lower--
  while (!Number.isFinite(count[upper])) upper++
  return [plan(lower, "lighter"), plan(upper, "heavier")]
}
