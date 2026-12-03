const omitted = /[\p{White_Space}\p{Cc}\p{Cs}\p{Default_Ignorable_Code_Point}]/u

type MissingCharacter = Readonly<{
  character: string
  codePoint: string
  occurrences: number
}>

export type Coverage = Readonly<{
  checked: number
  covered: number
  missing: MissingCharacter[]
}>

export function checkCoverage(
  text: string,
  hasCharacter: (codePoint: number) => boolean
): Coverage {
  const characters = new Map<string, number>()
  for (const character of text) {
    if (!omitted.test(character)) {
      characters.set(character, (characters.get(character) ?? 0) + 1)
    }
  }

  const missing: MissingCharacter[] = []
  for (const [character, occurrences] of characters) {
    const codePoint = character.codePointAt(0)!
    if (!hasCharacter(codePoint)) {
      missing.push({
        character,
        codePoint: `U+${codePoint.toString(16).toUpperCase().padStart(4, "0")}`,
        occurrences,
      })
    }
  }
  return {
    checked: characters.size,
    covered: characters.size - missing.length,
    missing,
  }
}
