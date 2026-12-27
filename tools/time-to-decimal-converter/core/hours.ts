import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
export function separator(lang: string) {
  return new Intl.NumberFormat(lang)
    .formatToParts(1.5)
    .find((p) => p.type === "decimal")!.value
}
function read(text: string, lang: string) {
  const value = text
    .replace(/[０-９：，．＋－]/g, (c) => c.normalize("NFKC"))
    .replace("−", "-")
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (c) =>
      String(
        c.charCodeAt(0) -
          (c <= "٩" ? 0x660 : c <= "۹" ? 0x6f0 : c <= "९" ? 0x966 : 0xe50)
      )
    )
  if (value.length > 32 || /e/i.test(value)) return null
  const match = /^([+-]?)(\d+):([0-5]\d)(?::([0-5]\d))?$/.exec(value)
  if (match) {
    const seconds = new D(match[2]!)
      .mul(3600)
      .add(Number(match[3]) * 60 + Number(match[4] ?? 0))
    return match[1] === "-" ? seconds.neg() : seconds
  }
  const parsed = parseDecimalText(value, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new D(parsed.value).mul(3600) : null
}
function clock(seconds: Decimal) {
  const total = seconds.abs().round()
  const sign = seconds.isNegative() && !total.isZero() ? "-" : ""
  const rest = total.mod(3600).toNumber()
  const pad = (n: number) => String(n).padStart(2, "0")
  return (
    sign +
    total.divToInt(3600).toFixed() +
    ":" +
    pad(Math.floor(rest / 60)) +
    ":" +
    pad(rest % 60)
  )
}
export function exceedsLimit(text: string) {
  if (text.length > 20000) return true
  const lines = text.split(/\r\n?|\n/)
  return lines.length > 500 + (lines.at(-1) === "" ? 1 : 0)
}

export function convert(text: string, lang: string, places: number) {
  if (exceedsLimit(text)) return { error: "limit" } as const
  const lines = text.split(/\r\n?|\n/)
  const point = separator(lang)
  const time: string[] = [],
    decimal: string[] = []
  for (const [i, line] of lines.entries()) {
    const raw = line.trim()
    if (!raw) {
      time.push("")
      decimal.push("")
      continue
    }
    const seconds = read(raw, lang)
    if (!seconds) return { error: "invalid", line: i + 1 } as const
    time.push(clock(seconds))
    decimal.push(
      seconds.div(3600).toDecimalPlaces(places).toFixed().replace(".", point)
    )
  }
  return { time: time.join("\n"), decimal: decimal.join("\n") }
}
