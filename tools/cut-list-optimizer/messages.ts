import { displayMeasure } from "./core/draft"
import type { Unit } from "./core/draft"
import type english from "./messages/en.json"

export type Messages = typeof english

export function interpolate(message: string, key: string, value: string) {
  return message.replaceAll(`{${key}}`, () => value)
}

export function formatPlan(lang: string, unit: Unit) {
  const count = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const measure = new Intl.NumberFormat(lang, {
    maximumFractionDigits: unit === "mm" ? 3 : 6,
    useGrouping: false,
  })
  const dimension = (value: number) =>
    measure.format(displayMeasure(value, unit))
  const dimensions = (length: number, width: number) =>
    `${dimension(length)} × ${dimension(width)}`
  return {
    count: count.format,
    dimensions,
    percent: percent.format,
    distance: (value: number) => `${dimension(value)} ${unit}`,
    size: (length: number, width: number) =>
      `${dimensions(length, width)} ${unit}`,
  }
}

export type PlanFormat = ReturnType<typeof formatPlan>
