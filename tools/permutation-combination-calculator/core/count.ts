const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙"

export function parseCount(input: string) {
  const text = input.trim()
  if (!text) return null
  const normalized = text.replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) =>
    String(digits.indexOf(d) % 10)
  )
  return /^\d+$/.test(normalized) && Number(normalized) <= 1000
    ? Number(normalized)
    : NaN
}

export function selections(n: number, r: number, repeat: boolean) {
  let combinations = 1n
  let permutations = 1n
  for (let i = 0; i < r; i++) {
    // C(n,i+1) or C(n+i,i+1) for combinations with repetition.
    combinations =
      (combinations * BigInt(repeat ? n + i : n - i)) / BigInt(i + 1)
    permutations *= BigInt(repeat ? n : n - i)
  }
  return {
    combinations: String(combinations),
    permutations: String(permutations),
  }
}
