const multipliers: Record<string, number> = {
  Z: 0.001,
  Y: 0.01,
  R: 0.01,
  X: 0.1,
  S: 0.1,
  A: 1,
  B: 10,
  H: 10,
  C: 100,
  D: 1000,
  E: 10000,
  F: 100000,
}

type Reading = {
  kind: "three" | "four" | "decimal" | "jumper" | "EIA-96"
  ohms: number
  factors?: [number, number]
}

export function decode(
  code: string
): Reading[] | null | "invalid" | "indexError" {
  if (code.length > 4) return "invalid"
  if (/^0+$/.test(code)) return [{ kind: "jumper", ohms: 0 }]
  if (/^\d{0,2}$/.test(code) || code === "R") return null
  if (/^\d{3,4}$/.test(code)) {
    const digits = Number(code.slice(0, -1))
    if (!digits) return "invalid"
    const multiplier = 10 ** Number(code.at(-1))
    return [
      {
        kind: code.length === 3 ? "three" : "four",
        ohms: digits * multiplier,
        factors: [digits, multiplier],
      },
    ]
  }

  const readings: Reading[] = []
  if (/^\d*R\d*$/.test(code)) {
    readings.push({ kind: "decimal", ohms: Number(code.replace("R", ".")) })
  }
  if (/^\d{2}[A-Z]$/.test(code)) {
    const multiplier = multipliers[code[2]!]
    if (!multiplier) return "invalid"
    const index = Number(code.slice(0, 2))
    if (index >= 1 && index <= 96) {
      // E96 has 96 logarithmic steps per decade, rounded to three significant digits.
      const base = Math.round(100 * 10 ** ((index - 1) / 96))
      const ohms = base * multiplier
      if (readings[0]?.ohms !== ohms)
        readings.push({ kind: "EIA-96", ohms, factors: [base, multiplier] })
    } else if (!readings.length) return "indexError"
  }
  return readings.length ? readings : "invalid"
}

export function formatReading({ ohms, factors }: Reading, lang: string) {
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 12 })
  const scales = [
    [1e9, "GΩ"],
    [1e6, "MΩ"],
    [1e3, "kΩ"],
    [1, "Ω"],
    [0.001, "mΩ"],
  ] as const
  const [scale, unit] = scales.find(([n]) => ohms >= n) ?? [1, "Ω"]
  const value = number.format(ohms / scale) + " " + unit
  const full = number.format(ohms) + " Ω"
  const formula = factors
    ? factors.map((x) => number.format(x)).join(" × ") + " Ω"
    : undefined
  return {
    value,
    detail: formula ? formula + " = " + full : scale === 1 ? undefined : full,
  }
}
