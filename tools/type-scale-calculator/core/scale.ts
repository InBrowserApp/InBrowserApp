import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export function defaults(lang: string) {
  return {
    base: "16",
    root: "16",
    ratio: (1.25).toLocaleString(lang),
    above: 4,
    below: 2,
  }
}

export type Field = "base" | "root" | "ratio"

export function scale(settings: ReturnType<typeof defaults>, lang: string) {
  const errors: Partial<Record<Field, "sizeError" | "ratioError">> = {}
  function read(key: Field) {
    const text = settings[key].trim()
    if (!text) return
    const parsed =
      text.length <= 24 && !/[eE]/.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? new Decimal(parsed.value) : null
    const ratio = key === "ratio"
    if (!value || value.lt(ratio ? "1.01" : 1) || value.gt(ratio ? 2 : 128)) {
      errors[key] = ratio ? "ratioError" : "sizeError"
      return
    }
    return value
  }
  const base = read("base"),
    root = read("root"),
    ratio = read("ratio")
  if (!base || !root || !ratio) return { errors }
  const { above, below } = settings
  const rows = Array.from({ length: above + below + 1 }, (_, index) => {
    const step = above - index
    const size = base.times(ratio.pow(step))
    const rem = size.div(root)
    return {
      step,
      px: size.toDP(4).toFixed(),
      rem: rem.toDP(rem.lt(0.1) ? 8 : 5).toFixed(),
    }
  })
  const css = [
    ":root {",
    ...rows.map(({ step, rem }) => `  --step-${step}: ${rem}rem;`),
    "}",
  ].join("\n")
  return { errors, rows, css }
}
