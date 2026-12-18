import english from "./messages/en.json"
import { groups, normalize, type Entry } from "./core/symbols"

type Data = {
  annotations: {
    annotations: Record<string, { tts: string[]; default?: string[] }>
  }
}
const loaders: Record<string, () => Promise<{ default: Data }>> = {
  ar: () => import("cldr-annotations-full/annotations/ar/annotations.json"),
  de: () => import("cldr-annotations-full/annotations/de/annotations.json"),
  en: () => import("cldr-annotations-full/annotations/en/annotations.json"),
  es: () => import("cldr-annotations-full/annotations/es/annotations.json"),
  fr: () => import("cldr-annotations-full/annotations/fr/annotations.json"),
  he: () => import("cldr-annotations-full/annotations/he/annotations.json"),
  hi: () => import("cldr-annotations-full/annotations/hi/annotations.json"),
  id: () => import("cldr-annotations-full/annotations/id/annotations.json"),
  it: () => import("cldr-annotations-full/annotations/it/annotations.json"),
  ja: () => import("cldr-annotations-full/annotations/ja/annotations.json"),
  ko: () => import("cldr-annotations-full/annotations/ko/annotations.json"),
  ms: () => import("cldr-annotations-full/annotations/ms/annotations.json"),
  nl: () => import("cldr-annotations-full/annotations/nl/annotations.json"),
  no: () => import("cldr-annotations-full/annotations/no/annotations.json"),
  pl: () => import("cldr-annotations-full/annotations/pl/annotations.json"),
  pt: () => import("cldr-annotations-full/annotations/pt/annotations.json"),
  ru: () => import("cldr-annotations-full/annotations/ru/annotations.json"),
  sv: () => import("cldr-annotations-full/annotations/sv/annotations.json"),
  th: () => import("cldr-annotations-full/annotations/th/annotations.json"),
  tr: () => import("cldr-annotations-full/annotations/tr/annotations.json"),
  vi: () => import("cldr-annotations-full/annotations/vi/annotations.json"),
  "zh-CN": () =>
    import("cldr-annotations-full/annotations/zh/annotations.json"),
  "zh-TW": () =>
    import("cldr-annotations-full/annotations/zh-Hant/annotations.json"),
}
function names(data: Data, m: typeof english, glyph: string) {
  const extra: Record<string, string> = m.extra
  const plain = glyph.normalize("NFKC")
  if (groups.powers.includes(glyph)) {
    const label = plain.includes("⁄")
      ? extra.fraction
      : glyph >= "₀"
        ? extra.sub
        : extra.sup
    return [label + " " + plain.replace("⁄", "/")]
  }
  if (extra[glyph]) return [extra[glyph]]
  const info = data.annotations.annotations[glyph]!
  return [...info.tts, ...(info.default ?? [])]
}

// Keep the full CLDR files out of the hydrated picker.
export async function loadSymbolCatalog(
  lang: string,
  m: typeof english
): Promise<Entry[]> {
  const local = (await loaders[lang]!()).default
  const en = (await loaders.en!()).default
  return Array.from(new Set(Object.values(groups).join("")), (glyph) => {
    const labels = names(local, m, glyph)
    const category = Object.entries(groups)
      .filter(([k, value]) => k !== "popular" && value.includes(glyph))
      .flatMap(([k]) => [
        m[k as keyof typeof groups],
        english[k as keyof typeof groups],
      ])
    return {
      glyph,
      name: labels[0]!,
      code:
        "U+" +
        glyph.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0"),
      terms: normalize(
        [
          ...new Set([...labels, ...names(en, english, glyph), ...category]),
        ].join(" ")
      ),
    }
  })
}
