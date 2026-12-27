import { fractionalBits, letterBits, numberBits } from "@workspace/drill-bits"
import { parseDecimalText } from "@workspace/localized-number"

const mmPerInch = 25.4
const sets = {
  metric: Array.from({ length: 254 }, (_, i) => ({
    size: (i + 1) / 10,
    name: "",
  })),
  fraction: fractionalBits,
  number: [...numberBits].reverse(),
  letter: letterBits,
}

function diameter(text: string, lang: string) {
  const key = text
    .trim()
    .replace(/[０-９．，＃／]/g, (c) => c.normalize("NFKC"))
    .toUpperCase()
  const letter = letterBits.find((bit) => bit.name === key)
  if (letter) return letter.size * mmPerInch

  function read(raw: string, integer = false) {
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const pattern = integer ? /^\d{1,6}$/ : /^(?:\d+(?:\.\d{0,6})?|\.\d{1,6})$/
    return parsed.kind === "valid" && pattern.test(parsed.value)
      ? Number(parsed.value)
      : NaN
  }
  if (key.startsWith("#")) {
    const index = read(key.slice(1), true) - 1
    return (numberBits[index]?.size ?? NaN) * mmPerInch
  }
  const inches = /(?:IN|["″])$/.test(key)
  const value = key.replace(/(?:MM|IN|["″])$/, "")
  if (value.includes("/") && !key.endsWith("MM")) {
    const [a, b, ...extra] = value.split("/")
    return b && !extra.length
      ? (read(a!, true) / read(b, true)) * mmPerInch
      : NaN
  }
  return read(value) * (inches ? mmPerInch : 1)
}

export function lookup(text: string, lang: string) {
  const mm = diameter(text, lang)
  if (!(mm > 0 && mm <= mmPerInch)) return
  const rows = (Object.keys(sets) as (keyof typeof sets)[]).map((kind) => {
    const bits = sets[kind]
    const scale = kind === "metric" ? 1 : mmPerInch
    // Work in ascending order and ignore floating point noise at midpoints.
    const closest = bits.reduce(
      (best, bit, i) =>
        Math.abs(bit.size * scale - mm) <
        Math.abs(bits[best]!.size * scale - mm) - 1e-12
          ? i
          : best,
      0
    )
    const nearby = bits
      .slice(Math.max(0, closest - 1), closest + 2)
      .map((bit) => {
        const size = bit.size * scale
        const delta = size - mm
        return {
          name: bit.name,
          mm: size,
          delta: Math.abs(delta) < 1e-12 ? 0 : delta,
          closest: bit === bits[closest],
        }
      })
    return { kind, nearby }
  })
  return { mm, inch: mm / mmPerInch, rows }
}
