import type messages from "./messages/en.json"

export type Messages = typeof messages

export const structures = [
  ["fraction", "a⁄b", String.raw`\frac{#0}{#?}`],
  ["power", "x²", String.raw`{#@}^{#?}`],
  ["subscript", "x₁", String.raw`{#@}_{#?}`],
  ["root", "√x", String.raw`\sqrt{#0}`],
  ["brackets", "(x)", String.raw`\left(#0\right)`],
  ["integral", "∫", String.raw`\int_{#?}^{#?}#0`],
  ["sum", "∑", String.raw`\sum_{#?}^{#?}#0`],
  ["limit", "lim", String.raw`\lim_{#?\to#?}#0`],
  ["matrix", "[⋯]", String.raw`\begin{bmatrix}#?&#?\\#?&#?\end{bmatrix}`],
] as const

export const symbols = [
  ["π", "\\pi"],
  ["θ", "\\theta"],
  ["α", "\\alpha"],
  ["β", "\\beta"],
  ["Δ", "\\Delta"],
  ["∞", "\\infty"],
  ["±", "\\pm"],
  ["×", "\\times"],
  ["÷", "\\div"],
  ["≤", "\\le"],
  ["≥", "\\ge"],
  ["≠", "\\ne"],
  ["≈", "\\approx"],
  ["→", "\\to"],
] as const

export const examples = [
  ["quadratic", String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`],
  ["calculus", String.raw`\int_0^1 x^2\,\mathrm{d}x=\frac{1}{3}`],
  [
    "matrixExample",
    String.raw`\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}5\\11\end{bmatrix}`,
  ],
] as const

export function unwrapMath(source: string) {
  const math = source.trim()
  const delimiters = [
    ["$$", "$$"],
    ["\\[", "\\]"],
    ["\\(", "\\)"],
    ["$", "$"],
  ] as const
  for (const [start, end] of delimiters) {
    if (
      math.length >= start.length + end.length &&
      math.startsWith(start) &&
      math.endsWith(end)
    ) {
      return math.slice(start.length, -end.length).trim()
    }
  }
  return math
}
