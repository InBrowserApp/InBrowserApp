import traditionalDictionary from "@pinyin-pro/data/traditional"
import { addTraditionalDict, pinyin } from "pinyin-pro"

addTraditionalDict(traditionalDictionary)

const ideograph = /\p{Script=Han}/u
const hanCluster = /\p{Script=Han}\p{Variation_Selector}*/gu
const variationSelectors = /\p{Variation_Selector}/gu
const rowsPerSheet = 8
export const boxesPerRow = 8
export const tracingOptions = [0, 1, 2, 3, 4] as const
export type Paper = "a4" | "letter"

export type PracticeRow = { character: string; reading: string }

export function practiceRows(text: string): PracticeRow[] {
  const characters = text.match(hanCluster) ?? []
  // Normalize only the lookup so glyph variants do not interrupt phrase context.
  const lookupText = text.replace(variationSelectors, "").normalize("NFC")
  const syllables = pinyin(lookupText, {
    type: "all",
    nonZh: "spaced",
    traditional: true,
    segmentit: 1,
  }).filter(({ origin }) => ideograph.test(origin))

  return characters.map((character, index) => ({
    character,
    reading: syllables[index]!.pinyin,
  }))
}

export function worksheets(rows: PracticeRow[]) {
  const pages: PracticeRow[][] = []
  for (let start = 0; start < rows.length; start += rowsPerSheet) {
    pages.push(rows.slice(start, start + rowsPerSheet))
  }
  return pages
}
