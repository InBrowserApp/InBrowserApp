export const groups = {
  popular: "✓✔✗☐☑★☆♥♡•→←↑↓↔⇒±×÷−≠≈≤≥∞π√°²³½¼©®™€£¥…–—",
  marks: "✓✔✗✖☐☑★☆♥♡♦♣♠♪♫•◦●○■□◆◇▲△▼▽",
  arrows: "←↑→↓↔↕↗↘↙↖↩↪⇐⇒⇔⇑⇓⇧⇥",
  math: "±∓×÷−≠≈≤≥∞π√∑∫∆∏∂∇∈∉⊂⊆∪∩∅∧∨¬∀∃∴∵∝≡⊕⊗∠⊥∥",
  writing: "°′″‰©®™№§¶†‡…·¡¿–—“”‘’«»‚„‐※‽",
  currency: "$€£¥₹₿₽₩¢₱₨₺₫₪฿₦₴",
  powers: "½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉",
}
export type Category = keyof typeof groups
export const categories = Object.keys(groups) as Category[]
export type Entry = { glyph: string; name: string; code: string; terms: string }

export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i")
}
export function matches(catalog: Entry[], category: Category, query: string) {
  const term = query.trim()
  if (!term)
    return Array.from(groups[category], (glyph) =>
      catalog.find((e) => e.glyph === glyph)!
    )
  const glyph = term.replace(/[\uFE0E\uFE0F]$/u, "")
  const exact = catalog.find((e) => e.glyph === glyph)
  if (exact) return [exact]
  const code = /^(?:U\+|0x)?([a-f\d]{4,6})$/i.exec(term)
  if (code) {
    const point = Number.parseInt(code[1]!, 16)
    return catalog.filter((e) => e.glyph.codePointAt(0) === point)
  }
  const words = normalize(term).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return catalog.filter((e) => words.every((word) => e.terms.includes(word)))
}
