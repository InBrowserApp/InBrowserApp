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
  const exact = catalog.find(
    (e) => e.glyph === term.replace(/[\uFE0E\uFE0F]$/u, "")
  )
  if (exact) return [exact]
  const code = /^(?:U\+|0x)?([a-f\d]{4,6})$/i.exec(term)
  if (code)
    return catalog.filter(
      (e) => e.glyph.codePointAt(0) === Number.parseInt(code[1]!, 16)
    )
  const words = normalize(term).split(/\s+/)
  return catalog.filter((e) => words.every((word) => e.terms.includes(word)))
}
