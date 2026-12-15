import { abs, gcd } from "@workspace/fraction-math"

const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

type Step = {
  next: bigint
  previousGcd: bigint
  previousLcm: bigint
  gcd: bigint
  divisor: bigint
  lcm: bigint
}

export function calculate(input: string) {
  // The LCM can grow to the full combined digit count of a list of coprimes.
  if (input.length > 2048) return { kind: "tooLong" } as const
  const entries = input
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
    .replace(/[−－]/g, "-")
    .replaceAll("＋", "+")
    .split(/[\s,;，；、،؛]+/)
    .filter(Boolean)

  const invalid = entries.findIndex((entry) => !/^[+-]?\d+$/.test(entry))
  if (invalid !== -1) return { kind: "invalid", index: invalid + 1 } as const
  if (entries.length < 2) return { kind: "incomplete" } as const

  let factor = abs(BigInt(entries[0]!))
  let multiple = factor
  const steps: Step[] = []
  for (const entry of entries.slice(1)) {
    const next = abs(BigInt(entry))
    const previousGcd = factor
    const previousLcm = multiple
    factor = gcd(previousGcd, next)
    // The running LCM and GCD can have different factors in common with next.
    const divisor =
      previousGcd === previousLcm ? factor : gcd(previousLcm, next)
    multiple = divisor === 0n ? 0n : (previousLcm / divisor) * next
    steps.push({
      next,
      previousGcd,
      previousLcm,
      gcd: factor,
      divisor,
      lcm: multiple,
    })
  }
  return { kind: "valid", gcd: factor, lcm: multiple, steps } as const
}
