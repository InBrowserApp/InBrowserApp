const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹"

export function factor(input: string) {
  const digits = input
    .trim()
    .replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (digit) =>
      String(
        "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙".indexOf(
          digit
        ) % 10
      )
    )
  if (!/^\d{1,12}$/.test(digits) || Number(digits) === 0) return null

  let rest = Number(digits)
  const powers: string[] = []
  const factors: number[] = []
  const divisors = [1]

  function take(prime: number) {
    const previous = divisors.length
    let exponent = 0
    let power = 1
    do {
      rest /= prime
      factors.push(prime)
      exponent++
      power *= prime
      // Combine each new power with all divisors of the earlier primes.
      for (let i = 0; i < previous; i++) divisors.push(divisors[i]! * power)
    } while (rest % prime === 0)
    const suffix =
      exponent === 1
        ? ""
        : String(exponent).replace(/\d/g, (d) => superscripts[Number(d)]!)
    powers.push(prime + suffix)
  }

  if (rest % 2 === 0) take(2)
  for (let i = 3; i * i <= rest; i += 2) {
    if (rest % i === 0) take(i)
  }
  if (rest > 1) take(rest)

  return {
    kind:
      factors.length === 0
        ? "one"
        : factors.length === 1
          ? "prime"
          : "composite",
    product: powers.join(" × "),
    expanded: factors.length > powers.length ? factors.join(" × ") : "",
    divisors: divisors.sort((a, b) => a - b),
  } as const
}
