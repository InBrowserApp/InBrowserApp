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

export function removeAccents(text: string, extra = false) {
  // Normalize only Latin letters and their combining marks. Whole-string
  // decomposition would also change e.g. Hangul or accented Greek text.
  const plain = text.replace(/\p{Script=Latin}\p{M}*/gu, (cluster) => {
    if (cluster.length === 1 && cluster.charCodeAt(0) < 128) return cluster
    const parts = cluster.normalize("NFD")
    const stripped = parts.replace(
      /(?=\p{Script=Inherited})\p{Diacritic}/gu,
      ""
    )
    return parts === stripped ? cluster : stripped
  })
  return extra
    ? plain.replace(/[æÆœŒßẞþÞøØłŁđĐðÐħĦı]/g, (c) => replacements[c]!)
    : plain
}
