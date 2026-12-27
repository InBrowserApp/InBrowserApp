import { parseDecimalText } from "@workspace/localized-number"
import type english from "./messages/en.json"

export type Messages = typeof english
export const stages = ["prep", "cook", "rest"] as const
type Stage = (typeof stages)[number]
export type Dish = Record<Stage | "name", string> & {
  id: number
  oven: boolean
}
export function blank(id: number): Dish {
  return { id, name: "", prep: "", cook: "", rest: "", oven: false }
}
export function sample(m: Messages): Dish[] {
  return [
    { id: 0, name: m.lasagna, prep: "15", cook: "45", rest: "10", oven: true },
    { id: 1, name: m.beans, prep: "10", cook: "10", rest: "", oven: false },
  ]
}
export function unused(d: Dish) {
  return !d.name.trim() && !d.oven && stages.every((k) => !d[k].trim())
}
type Step = {
  at: number
  minutes: number
  action: "startPrep" | "startOven" | "startCook" | "startRest"
  dish: string
  overlap?: "prepOverlap" | "ovenOverlap"
}
type ErrorCode = "minutesError" | "emptyError" | "longError"

function minutes(raw: string, lang: string) {
  if (!raw.trim()) return 0
  const value = parseDecimalText(raw.normalize("NFKC"), lang, {
    allowGrouping: false,
  })
  return value.kind === "valid" && /^\d+$/.test(value.value)
    ? Number(value.value)
    : NaN
}
export function schedule(
  time: string,
  dishes: Dish[],
  lang: string,
  m: Messages
) {
  const serve = Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
  const errors: Record<
    number,
    { message: ErrorCode; fields: readonly Stage[] }
  > = {}
  const steps: Step[] = []
  dishes.forEach((d, i) => {
    if (unused(d)) return
    const values = {
      prep: minutes(d.prep, lang),
      cook: minutes(d.cook, lang),
      rest: minutes(d.rest, lang),
    }
    const { prep, cook, rest } = values
    const total = prep + cook + rest
    const invalid = stages.filter((k) => !Number.isFinite(values[k]))
    if (invalid.length)
      errors[d.id] = { message: "minutesError", fields: invalid }
    else if (total === 0 || total > 1440)
      errors[d.id] = {
        message: total === 0 ? "emptyError" : "longError",
        fields: stages,
      }
    else {
      const dish =
        d.name.trim() || m.dish.replace("{n}", (i + 1).toLocaleString(lang))
      if (prep)
        steps.push({
          at: serve - total,
          minutes: prep,
          action: "startPrep",
          dish,
        })
      if (cook)
        steps.push({
          at: serve - rest - cook,
          minutes: cook,
          action: d.oven ? "startOven" : "startCook",
          dish,
        })
      if (rest)
        steps.push({
          at: serve - rest,
          minutes: rest,
          action: "startRest",
          dish,
        })
    }
  })
  if (!time || Object.keys(errors).length || !steps.length) return { errors }
  steps.sort((a, b) => a.at - b.at)
  // Only the interval ending latest can extend beyond all earlier intervals.
  const latest: Partial<Record<Step["action"], Step>> = {}
  const groups = new Map<number, Step[]>()
  for (const step of steps) {
    const group = groups.get(step.at)
    if (group) group.push(step)
    else groups.set(step.at, [step])
    const { action, at } = step
    if (action !== "startPrep" && action !== "startOven") continue
    const prev = latest[action]
    if (prev && prev.at + prev.minutes > at) {
      prev.overlap = step.overlap =
        action === "startPrep" ? "prepOverlap" : "ovenOverlap"
    }
    if (!prev || prev.at + prev.minutes < at + step.minutes)
      latest[action] = step
  }
  groups.set(serve, [])
  return { errors, groups }
}
