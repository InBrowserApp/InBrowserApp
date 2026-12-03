export function formatSize(
  size: number,
  lang: string,
  mode?: "limit" | "bytes"
) {
  const [unit, divisor] =
    mode === "bytes" || size < 1000
      ? ["byte", 1]
      : size < 1_000_000
        ? ["kilobyte", 1000]
        : ["megabyte", 1_000_000]
  return new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    maximumFractionDigits: mode === "limit" ? 3 : 2,
  }).format(size / divisor)
}

export function formatReduction(
  inputSize: number,
  outputSize: number,
  lang: string
) {
  const reduction = (inputSize - outputSize) / inputSize
  return new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
    ...(reduction > 0 && reduction < 0.0001
      ? { maximumSignificantDigits: 1 }
      : {}),
  }).format(reduction)
}
