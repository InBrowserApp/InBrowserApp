import traditionalDictionary from "@pinyin-pro/data/traditional"
import { addTraditionalDict, pinyin } from "pinyin-pro"

addTraditionalDict(traditionalDictionary)

const ideograph = /\p{Script=Han}/u
const variationSelector = /\p{Variation_Selector}/u
const rowsPerSheet = 8
export const boxesPerRow = 8
export const tracingOptions = [0, 1, 2, 3, 4] as const
export type Paper = "a4" | "letter"

export type PracticeRow = { id: string; character: string; reading: string }

export function practiceRows(text: string): PracticeRow[] {
  const syllables = pinyin(text, {
    type: "all",
    nonZh: "spaced",
    traditional: true,
    segmentit: 1,
  })
  const characters: { character: string; reading: string }[] = []
  let previous: (typeof characters)[number] | undefined
  for (const syllable of syllables) {
    if (ideograph.test(syllable.origin)) {
      previous = { character: syllable.origin, reading: syllable.pinyin }
      characters.push(previous)
    } else if (previous && variationSelector.test(syllable.origin)) {
      previous.character += syllable.origin
    } else {
      previous = undefined
    }
  }

  const occurrences = new Map<string, number>()
  return characters.map((row) => {
    const key = JSON.stringify([row.character, row.reading])
    const occurrence = (occurrences.get(key) ?? 0) + 1
    occurrences.set(key, occurrence)
    return { ...row, id: `${key}:${occurrence}` }
  })
}

export function worksheets(rows: PracticeRow[]) {
  const pages: PracticeRow[][] = []
  for (let start = 0; start < rows.length; start += rowsPerSheet) {
    pages.push(rows.slice(start, start + rowsPerSheet))
  }
  return pages
}
