const styles = [
  { id: "bold", start: 0x1d400, zero: 0x1d7ce },
  { id: "script", start: 0x1d49c },
  { id: "double", start: 0x1d538, zero: 0x1d7d8 },
  { id: "circled", start: 0x24b6, zero: 0x24ea },
  { id: "italic", start: 0x1d434 },
  { id: "fraktur", start: 0x1d504 },
  { id: "boldScript", start: 0x1d4d0 },
  { id: "sansBold", start: 0x1d5d4, zero: 0x1d7ec },
  { id: "mono", start: 0x1d670, zero: 0x1d7f6 },
  { id: "wide", start: 0xff21, zero: 0xff10 },
] as const

// Unicode kept earlier letterlike symbols in their original block.
const exceptions: Record<number, string> = {
  0x1d455: "ℎ",
  0x1d49d: "ℬ",
  0x1d4a0: "ℰ",
  0x1d4a1: "ℱ",
  0x1d4a3: "ℋ",
  0x1d4a4: "ℐ",
  0x1d4a7: "ℒ",
  0x1d4a8: "ℳ",
  0x1d4ad: "ℛ",
  0x1d4ba: "ℯ",
  0x1d4bc: "ℊ",
  0x1d4c4: "ℴ",
  0x1d506: "ℭ",
  0x1d50b: "ℌ",
  0x1d50c: "ℑ",
  0x1d515: "ℜ",
  0x1d51d: "ℨ",
  0x1d53a: "ℂ",
  0x1d53f: "ℍ",
  0x1d545: "ℕ",
  0x1d547: "ℙ",
  0x1d548: "ℚ",
  0x1d549: "ℝ",
  0x1d551: "ℤ",
}
type Style = (typeof styles)[number]

function substitute(cluster: string, style: Style) {
  if (cluster.length !== 1) return cluster
  const n = cluster.charCodeAt(0)
  if (n >= 48 && n <= 57 && "zero" in style) {
    const base = style.id === "circled" && n !== 48 ? 0x245f : style.zero
    return String.fromCodePoint(base + n - 48)
  }
  if (!/[A-Za-z]/.test(cluster)) return cluster
  const offset = n < 97 ? n - 65 : n - 97 + (style.id === "wide" ? 32 : 26)
  const point = style.start + offset
  return exceptions[point] ?? String.fromCodePoint(point)
}

const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null

export function preview(text: string) {
  if (text.length > 560 || Array.from(text).length > 280) return "long"
  if (!text.trim()) return "empty"
  // Only ASCII is safe to transform without grapheme segmentation.
  if (!segmenter && /[^\p{ASCII}]/u.test(text)) return "unsupported"
  const clusters = segmenter
    ? Array.from(segmenter.segment(text), (s) => s.segment)
    : Array.from(text)
  const results = styles
    .map((style) => ({
      id: style.id,
      value: clusters.map((c) => substitute(c, style)).join(""),
    }))
    .filter((r) => r.value !== text)
  return results.length ? results : "unchanged"
}
