export type Shape = {
  unit: "px" | "%"
  x: number[]
  y?: number[]
}

export const presets: Record<"rounded" | "pill" | "opposite" | "blob", Shape> =
  {
    rounded: { unit: "px", x: [24] },
    pill: { unit: "px", x: [100] },
    opposite: { unit: "px", x: [40, 0, 40, 0] },
    blob: { unit: "%", x: [60, 40, 35, 65], y: [35, 55, 45, 65] },
  }

export function radius({ unit, x, y }: Shape) {
  function shorthand(values: number[]) {
    const [tl, tr, br, bl] = values
    let count = values.length
    if (count === 4 && bl === tr) count = 3
    if (count === 3 && br === tl) count = 2
    if (count === 2 && tr === tl) count = 1
    return values
      .slice(0, count)
      .map((v) => (v ? v + unit : "0"))
      .join(" ")
  }
  const horizontal = shorthand(x)
  const vertical = y && shorthand(y)
  return vertical && horizontal !== vertical
    ? horizontal + " / " + vertical
    : horizontal
}
