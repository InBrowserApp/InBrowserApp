import unicodeEmoji from "emojibase-data/en/compact.json"

import { GROUPS, withoutPresentation, type CatalogEmoji } from "./core/emoji"

// Emojibase's Unicode group 2 contains standalone components, not picker items.
const groupsById = [GROUPS[0], GROUPS[1], undefined, ...GROUPS.slice(2)]

type EmojibaseLoader = () => Promise<{ default: typeof unicodeEmoji }>

const emojibaseLoaders: Partial<Record<string, EmojibaseLoader>> = {
  de: () => import("emojibase-data/de/compact.json"),
  es: () => import("emojibase-data/es/compact.json"),
  fr: () => import("emojibase-data/fr/compact.json"),
  hi: () => import("emojibase-data/hi/compact.json"),
  it: () => import("emojibase-data/it/compact.json"),
  ja: () => import("emojibase-data/ja/compact.json"),
  ko: () => import("emojibase-data/ko/compact.json"),
  ms: () => import("emojibase-data/ms/compact.json"),
  nl: () => import("emojibase-data/nl/compact.json"),
  no: () => import("emojibase-data/nb/compact.json"),
  pl: () => import("emojibase-data/pl/compact.json"),
  pt: () => import("emojibase-data/pt/compact.json"),
  ru: () => import("emojibase-data/ru/compact.json"),
  sv: () => import("emojibase-data/sv/compact.json"),
  th: () => import("emojibase-data/th/compact.json"),
  vi: () => import("emojibase-data/vi/compact.json"),
  "zh-CN": () => import("emojibase-data/zh/compact.json"),
  "zh-TW": () => import("emojibase-data/zh-hant/compact.json"),
}

type Annotation = { tts: readonly string[]; default?: readonly string[] }
type Annotations = Partial<Record<string, Annotation>>

const localAliases: Partial<
  Record<string, Readonly<Record<string, readonly string[]>>>
> = {
  "zh-CN": { "❤️": ["爱心"] },
  "zh-TW": { "❤️": ["紅心"] },
}

type CldrLoaders = readonly [
  () => Promise<{ default: { annotations: { annotations: Annotations } } }>,
  () => Promise<{
    default: { annotationsDerived: { annotations: Annotations } }
  }>,
]

// Add CLDR names and keywords for the site locales Emojibase does not ship.
const cldrLoaders: Partial<Record<string, CldrLoaders>> = {
  ar: [
    () => import("cldr-annotations-full/annotations/ar/annotations.json"),
    () =>
      import("cldr-annotations-derived-full/annotationsDerived/ar/annotations.json"),
  ],
  he: [
    () => import("cldr-annotations-full/annotations/he/annotations.json"),
    () =>
      import("cldr-annotations-derived-full/annotationsDerived/he/annotations.json"),
  ],
  id: [
    () => import("cldr-annotations-full/annotations/id/annotations.json"),
    () =>
      import("cldr-annotations-derived-full/annotationsDerived/id/annotations.json"),
  ],
  tr: [
    () => import("cldr-annotations-full/annotations/tr/annotations.json"),
    () =>
      import("cldr-annotations-derived-full/annotationsDerived/tr/annotations.json"),
  ],
}

async function loadEmojiCatalog(language: string): Promise<CatalogEmoji[]> {
  const loadEmojibase = emojibaseLoaders[language]
  const source = loadEmojibase ? (await loadEmojibase()).default : unicodeEmoji
  const aliases = localAliases[language]

  const loaders = cldrLoaders[language]
  let annotations: Annotations | undefined
  if (loaders) {
    const [base, derived] = await Promise.all([loaders[0](), loaders[1]()])
    annotations = {
      ...derived.default.annotationsDerived.annotations,
      ...base.default.annotations.annotations,
    }
  }

  return source.flatMap((entry) => {
    const group = groupsById[entry.group ?? -1]
    if (!group) return []

    const glyph = entry.unicode
    const annotation = annotations?.[withoutPresentation(glyph)]

    return [
      {
        glyph,
        group,
        name: annotation?.tts[0] ?? entry.label,
        keywords: [
          ...(annotation?.default ?? entry.tags ?? []),
          ...(aliases?.[glyph] ?? []),
        ],
        variants: entry.skins?.map((skin) => skin.unicode),
      },
    ]
  })
}

export { loadEmojiCatalog }
