import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Mode = "samples" | "ms"
const D = Decimal.clone({ precision: 32 })

function read(raw: string, lang: string, kind: Mode | "rate") {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 32 || /e/i.test(text)) return null
  const group = new Intl.NumberFormat(lang)
    .formatToParts(10000)
    .find((part) => part.type === "group")!.value
  const parsed = parseDecimalText(
    group.trim() ? text : text.replace(/[ \u00a0\u202f]/g, group),
    lang
  )
  if (parsed.kind !== "valid") return null
  const value = new D(parsed.value)
  if (value.lt(0)) return null
  if (kind === "ms") return value.lt(1e9) && value.dp() <= 6 ? value : null
  if (!value.isInteger()) return null
  if (kind === "rate") return value.gte(1) && value.lte(1e6) ? value : null
  return value.lt(1e12) ? value : null
}

export function convert(
  rateText: string,
  raw: string,
  mode: Mode,
  lang: string
) {
  const rate = read(rateText, lang, "rate")
  const input = read(raw, lang, mode)
  if (!rate) return { rate, input }
  const duration = (samples: Decimal.Value) =>
    new D(samples).mul(1000).div(rate).toDecimalPlaces(6)
  const buffers = [32, 64, 128, 256, 512, 1024, 2048].map((samples) => ({
    samples,
    ms: duration(samples),
  }))
  if (!input) return { rate, input, buffers }
  const samples = mode === "ms" ? input.mul(rate).div(1000).round() : input
  return { rate, input, buffers, result: { samples, ms: duration(samples) } }
}
