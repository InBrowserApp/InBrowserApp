const replacements: Record<string, string> = {
  æ: "ae",
  Æ: "AE",
  œ: "oe",
  Œ: "OE",
  ß: "ss",
  ẞ: "SS",
  þ: "th",
  Þ: "TH",
  ø: "o",
  Ø: "O",
  ł: "l",
  Ł: "L",
  đ: "d",
  Đ: "D",
  ð: "d",
  Ð: "D",
  ħ: "h",
  Ħ: "H",
  ı: "i",
}

// Plain ASCII letters only need work when followed by a combining mark.
const latin = /([A-Za-z](?=\p{M})|(?![A-Za-z])\p{Script=Latin})(\p{M}*)/gu
const accent = /(?=\p{Script=Inherited})\p{Diacritic}/gu

export function removeAccents(text: string, extra = false) {
  return text.replace(latin, (_, letter: string, marks: string) => {
    // Normalize one letter at a time. Normalizing arbitrary runs of marks
    // can require expensive reordering and can alter unrelated characters.
    const parts = letter.normalize("NFD")
    const base =
      parts.length > letter.length ? parts.replace(accent, "") : letter
    return (
      (extra ? (replacements[base] ?? base) : base) + marks.replace(accent, "")
    )
  })
}
