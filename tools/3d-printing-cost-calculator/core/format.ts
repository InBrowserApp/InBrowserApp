export function formatCost(value: number, format: Intl.NumberFormat): string {
  // Normalize binary floating-point noise once, before currency display rounds the final amount.
  const formatted = format.format(Number(value.toPrecision(15)))
  if (value > 0 && formatted === format.format(0)) {
    const decimals = format
      .formatToParts(0)
      .find((part) => part.type === "fraction")
    return `< ${format.format(10 ** -(decimals?.value.length ?? 0))}`
  }
  return formatted
}
