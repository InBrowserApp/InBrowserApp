export const UNITS = { millimeter: 1, centimeter: 10, inch: 25.4 } as const
export const PATTERN_ROWS = { straight: 1, half: 2, third: 3 } as const
export const ALIGNMENTS = ["center", "corner"] as const
const DIMENSIONS = [
  "width",
  "height",
  "tileWidth",
  "tileHeight",
  "grout",
] as const

export type Unit = keyof typeof UNITS
type Alignment = (typeof ALIGNMENTS)[number]
export type Dimensions = (typeof DIMENSIONS)[number]
export type Pattern = keyof typeof PATTERN_ROWS
export type Draft = Record<Dimensions, string> & {
  unit: Unit
  pattern: Pattern
  alignment: Alignment
}

export const EXAMPLE: Draft = {
  width: "420",
  height: "320",
  tileWidth: "60",
  tileHeight: "30",
  grout: "0.3",
  unit: "centimeter",
  pattern: "third",
  alignment: "center",
}

const STORAGE_KEY = "inbrowser:tile-layout"

export function roundMillimeters(value: number) {
  return Math.round(value * 1e6) / 1e6
}

export function millimeters(value: string, unit: Unit) {
  return value.trim() ? roundMillimeters(Number(value) * UNITS[unit]) : NaN
}

export function changeUnit(draft: Draft, unit: Unit): Draft {
  const resized = { ...draft, unit }
  for (const field of DIMENSIONS) {
    const current = millimeters(draft[field], draft.unit)
    if (Number.isFinite(current))
      resized[field] = String(Number((current / UNITS[unit]).toFixed(9)))
  }
  return resized
}

export function loadDraft(): Draft {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "null"
    ) as Draft | null
    if (
      saved &&
      Object.hasOwn(UNITS, saved.unit) &&
      Object.hasOwn(PATTERN_ROWS, saved.pattern) &&
      ALIGNMENTS.includes(saved.alignment) &&
      DIMENSIONS.every((key) => typeof saved[key] === "string")
    )
      return saved
  } catch {
    // An unavailable or malformed saved plan can be replaced with the example.
  }
  return EXAMPLE
}

export function saveDraft(draft: Draft) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  } catch {
    // The rest of the planner also works with browser storage disabled.
  }
}
