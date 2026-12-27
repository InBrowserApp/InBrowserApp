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
export type Field = "sensitivity" | "distance" | "dpi" | "target"
export type Inputs = Record<Field, string> & { source: Source }
const turn = new Decimal(360).mul("2.54")

export function calculate(input: Inputs, lang: string) {
  const errors = new Set<Field>()
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const options = { allowGrouping: key === "dpi" || key === "target" }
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
  const dpi = read("dpi")
  const target =
    source === "measured" || !input.target.trim() ? dpi : read("target")
  const speed =
    source === "measured" ? undefined : read("sensitivity")?.mul(yaw[source])
  const perInch = speed && dpi && speed.mul(dpi)
  const cm =
    source === "measured" ? read("distance") : perInch && turn.div(perInch)
  if (!target || !cm) return { errors }
  const factor = (perInch ?? turn.div(cm)).div(target)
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
    travel: cm.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 4,
    }),
    settings: Object.entries(yaw).map(([game, angle]) => ({
      game,
      ...value(factor.div(angle)),
    })),
  }
}
