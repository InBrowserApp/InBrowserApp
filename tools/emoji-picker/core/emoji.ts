const GROUPS = [
  "smileys",
  "people",
  "animals",
  "food",
  "travel",
  "activities",
  "objects",
  "symbols",
  "flags",
] as const

const SKIN_MODIFIERS = ["", "🏻", "🏼", "🏽", "🏾", "🏿"] as const

type EmojiGroup = (typeof GROUPS)[number]
type EmojiChoice = Readonly<{ glyph: string; name: string }>
type CatalogEmoji = EmojiChoice &
  Readonly<{
    group: EmojiGroup
    keywords: readonly string[]
    variants?: readonly string[]
  }>

function withoutPresentation(emoji: string) {
  return emoji.replace(/[\uFE0E\uFE0F]/gu, "")
}

function findExactEmoji(catalog: readonly CatalogEmoji[], query: string) {
  const normalized = withoutPresentation(query)

  for (const entry of catalog) {
    if (withoutPresentation(entry.glyph) === normalized) return entry

    const variant = entry.variants?.find(
      (glyph) => withoutPresentation(glyph) === normalized
    )
    if (variant) return { glyph: variant, name: entry.name }
  }

  return undefined
}

function applySkinTone(entry: CatalogEmoji, tone: number): EmojiChoice {
  const modifier = SKIN_MODIFIERS[tone]
  if (!modifier || !entry.variants) return entry

  const variant = entry.variants.find((glyph) => {
    const modifiers = glyph.match(/\p{Emoji_Modifier}/gu)
    return (
      modifiers?.[0] === modifier &&
      modifiers.every((value) => value === modifier)
    )
  })

  return variant ? { glyph: variant, name: entry.name } : entry
}

function normalizeSearch(text: string, language: string) {
  return text
    .toLocaleLowerCase(language)
    .normalize("NFKD")
    .replace(/(\p{Script=Latin})\p{Mark}+/gu, "$1")
}

function searchEmoji(
  catalog: readonly CatalogEmoji[],
  query: string,
  language: string
) {
  const normalized = normalizeSearch(query, language).trim()
  const terms = normalized.split(/\s+/u)
  const matchesTerms = (text: string) =>
    terms.every((term) => text.includes(term))
  const namedMatches: CatalogEmoji[] = []
  const keywordMatches: CatalogEmoji[] = []

  for (const entry of catalog) {
    const name = normalizeSearch(entry.name, language)
    if (name === normalized) {
      namedMatches.unshift(entry)
    } else if (matchesTerms(name)) {
      namedMatches.push(entry)
    } else {
      const searchable = `${name} ${normalizeSearch(entry.keywords.join(" "), language)}`
      if (matchesTerms(searchable)) {
        keywordMatches.push(entry)
      }
    }
  }

  return [...namedMatches, ...keywordMatches]
}

export {
  applySkinTone,
  findExactEmoji,
  GROUPS,
  searchEmoji,
  SKIN_MODIFIERS,
  withoutPresentation,
}
export type { CatalogEmoji, EmojiChoice, EmojiGroup }
