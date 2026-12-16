export const initial = {
  prepTime: "5",
  workTime: "20",
  restTime: "10",
  rounds: "8",
}
export type Field = keyof typeof initial
export const fields = Object.keys(initial) as Field[]
export const limits = {
  prepTime: [0, 3599],
  workTime: [1, 3599],
  restTime: [0, 3599],
  rounds: [1, 99],
} as const
const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

export function read(value: string, key: Field) {
  const text = value
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
  const n = Number(text)
  const [min, max] = limits[key]
  return /^\d+$/.test(text) && n >= min && n <= max ? n : null
}

export function schedule(input: typeof initial) {
  const prep = read(input.prepTime, "prepTime")
  const work = read(input.workTime, "workTime")
  const rest = read(input.restTime, "restTime")
  const rounds = read(input.rounds, "rounds")
  if (prep === null || work === null || rest === null || rounds === null)
    return null
  return {
    prep: prep * 1000,
    work: work * 1000,
    rest: rest * 1000,
    rounds,
    total: (prep + (work + rest) * rounds) * 1000,
  }
}

export type Phase = "prep" | "work" | "rest" | "done"
export function position(
  plan: NonNullable<ReturnType<typeof schedule>>,
  elapsed: number
): { phase: Phase; round: number; left: number } {
  const { prep, work, rest, rounds, total } = plan
  if (elapsed >= total) return { phase: "done", round: rounds, left: 0 }
  if (elapsed < prep) return { phase: "prep", round: 1, left: prep - elapsed }
  const cycle = work + rest
  const round = Math.floor((elapsed - prep) / cycle) + 1
  const offset = (elapsed - prep) % cycle
  return offset < work
    ? { phase: "work", round, left: work - offset }
    : { phase: "rest", round, left: cycle - offset }
}

export function format(ms: number) {
  const seconds = Math.ceil(ms / 1000)
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60]
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600))
  return parts.map((v) => String(v).padStart(2, "0")).join(":")
}
