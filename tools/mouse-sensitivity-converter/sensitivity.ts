import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

// Default horizontal degrees per count at sensitivity 1 (unzoomed).
export const yaw = {
  VALORANT: "0.07",
  "Counter-Strike 2": "0.022",
  "Apex Legends": "0.022",
  "Overwatch 2": "0.0066",
  "Team Fortress 2": "0.022",
}
export type Source = keyof typeof yaw | "measured"
export type Field = "sensitivity" | "distance" | "dpi" | "target" | "desired"
export type Inputs = Record<Field, string> & { source: Source }
const turn = new Decimal(360).mul("2.54")

export function calculate(input: Inputs, lang: string) {
  const errors = new Set<Field>()
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const options = {
      allowGrouping: key !== "sensitivity" && key !== "distance",
    }
    if (raw.length <= 32 && !/[eE]/.test(raw)) {
      let parsed = parseDecimalText(raw, lang, options)
      // Game settings also use decimal points on comma-decimal systems.
      if (
        parsed.kind === "invalid" &&
        !options.allowGrouping &&
        raw.includes(".")
      )
        parsed = parseDecimalText(raw, "en", options)
      if (parsed.kind === "valid") {
        const n = new Decimal(parsed.value)
        if (n.gt(0)) return n
      }
    }
    errors.add(key)
    return undefined
  }
  const { source } = input
  let cm: Decimal | undefined
  let target: Decimal | undefined
  let perInch: Decimal | undefined
  if (source === "measured") {
    cm = read("distance")
    target = read("desired")
    perInch = cm && turn.div(cm)
  } else {
    const dpi = read("dpi")
    const sensitivity = read("sensitivity")
    target = input.target.trim() ? read("target") : dpi
    perInch = dpi && sensitivity && dpi.mul(sensitivity).mul(yaw[source])
    cm = perInch && turn.div(perInch)
  }
  const travel = cm
    ?.toNumber()
    .toLocaleString(lang, { useGrouping: false, maximumSignificantDigits: 4 })
  if (!target || !perInch) return { errors, travel }
  const factor = perInch.div(target)
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
  function value(n: Decimal) {
    const copy = n.toSignificantDigits(10).toFixed()
    return { copy, display: format.format(Number(copy)) }
  }
  return {
    errors,
    travel,
    settings: Object.entries(yaw).map(([game, angle]) => ({
      game,
      ...value(factor.div(angle)),
    })),
  }
}
