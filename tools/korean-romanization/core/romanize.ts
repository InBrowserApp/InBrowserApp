// Modern Hangul syllables are laid out as initial × vowel × final in Unicode.
const INITIALS = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"]
const VOWELS = [
  "a",
  "ae",
  "ya",
  "yae",
  "eo",
  "e",
  "yeo",
  "ye",
  "o",
  "wa",
  "wae",
  "oe",
  "yo",
  "u",
  "wo",
  "we",
  "wi",
  "yu",
  "eu",
  "ui",
  "i",
]
const FINALS = [
  "",
  "ㄱ",
  "ㄲ",
  "ㄱㅅ",
  "ㄴ",
  "ㄴㅈ",
  "ㄴㅎ",
  "ㄷ",
  "ㄹ",
  "ㄹㄱ",
  "ㄹㅁ",
  "ㄹㅂ",
  "ㄹㅅ",
  "ㄹㅌ",
  "ㄹㅍ",
  "ㄹㅎ",
  "ㅁ",
  "ㅂ",
  "ㅂㅅ",
  "ㅅ",
  "ㅆ",
  "ㅇ",
  "ㅈ",
  "ㅊ",
  "ㅋ",
  "ㅌ",
  "ㅍ",
  "ㅎ",
]
const FINAL_SOUNDS: Record<string, string> = {
  ㄲ: "ㄱ",
  ㄱㅅ: "ㄱ",
  ㄴㅈ: "ㄴ",
  ㄴㅎ: "ㄴ",
  ㄹㄱ: "ㄱ",
  ㄹㅁ: "ㅁ",
  ㄹㅂ: "ㄹ",
  ㄹㅅ: "ㄹ",
  ㄹㅌ: "ㄹ",
  ㄹㅍ: "ㅂ",
  ㄹㅎ: "ㄹ",
  ㅂㅅ: "ㅂ",
  ㅅ: "ㄷ",
  ㅆ: "ㄷ",
  ㅈ: "ㄷ",
  ㅊ: "ㄷ",
  ㅋ: "ㄱ",
  ㅌ: "ㄷ",
  ㅍ: "ㅂ",
  ㅎ: "ㄷ",
}
const ONSET: Record<string, string> = {
  ㄱ: "g",
  ㄲ: "kk",
  ㄴ: "n",
  ㄷ: "d",
  ㄸ: "tt",
  ㄹ: "r",
  ㅁ: "m",
  ㅂ: "b",
  ㅃ: "pp",
  ㅅ: "s",
  ㅆ: "ss",
  ㅇ: "",
  ㅈ: "j",
  ㅉ: "jj",
  ㅊ: "ch",
  ㅋ: "k",
  ㅌ: "t",
  ㅍ: "p",
  ㅎ: "h",
}
const CODA: Record<string, string> = {
  "": "",
  ㄱ: "k",
  ㄴ: "n",
  ㄷ: "t",
  ㄹ: "l",
  ㅁ: "m",
  ㅂ: "p",
  ㅇ: "ng",
}
const ASPIRATED: Record<string, string> = {
  ㄱ: "ㅋ",
  ㄷ: "ㅌ",
  ㅂ: "ㅍ",
  ㅈ: "ㅊ",
}
const NASAL: Record<string, string> = { ㄱ: "ㅇ", ㄷ: "ㄴ", ㅂ: "ㅁ" }
const LIQUID_BEFORE_G = new Set("갉굵긁늙맑묽밝붉얽읽")

type Syllable = {
  char: string
  initial: string
  vowel: string
  final: string
  finalSound: string
}

function splitSyllable(char: string): Syllable {
  // The caller only passes characters in the modern Hangul syllable block.
  const offset = char.charCodeAt(0) - 0xac00
  const final = FINALS[offset % FINALS.length]!
  const initialAndVowel = Math.floor(offset / FINALS.length)
  return {
    char,
    initial: INITIALS[Math.floor(initialAndVowel / VOWELS.length)]!,
    vowel: VOWELS[initialAndVowel % VOWELS.length]!,
    final,
    finalSound: char === "밟" ? "ㅂ" : (FINAL_SOUNDS[final] ?? final),
  }
}

// Apply the sound change at one syllable boundary, returning the coda that
// stays behind and updating the onset of the next syllable.
function linkSyllables({ char, final, finalSound }: Syllable, next: Syllable) {
  const last = final.slice(-1)

  // Common compounds ending in 잎 insert ㄴ, as in 꽃잎 [꼰닙].
  if (next.char === "잎") next.initial = "ㄴ"

  if (next.initial === "ㅇ" && last !== "ㅇ") {
    const consonants = last === "ㅎ" ? final.slice(0, -1) : final
    const moved = consonants.slice(-1)
    if (next.vowel === "i" && (moved === "ㄷ" || moved === "ㅌ")) {
      next.initial = moved === "ㄷ" ? "ㅈ" : "ㅊ"
    } else if (moved) {
      next.initial = moved
    }
    return consonants.slice(0, -1)
  }

  // The written h stays in nouns such as 입학. The common verb suffix
  // -히- and its form -혀- instead fuse with a preceding stop.
  const isHiSuffix =
    next.vowel === "i" ||
    (next.vowel === "yeo" && (next.final === "" || next.final === "ㅆ"))
  const aspirated =
    next.initial === "ㅎ"
      ? (last === "ㅈ" || isHiSuffix) && ASPIRATED[last]
      : last === "ㅎ" && ASPIRATED[next.initial]
  if (aspirated) {
    next.initial =
      next.initial === "ㅎ" && aspirated === "ㅌ" ? "ㅊ" : aspirated
    return final.slice(0, -1)
  }
  if (last === "ㅎ" && next.initial === "ㅅ") {
    return final.slice(0, -1)
  }

  if (finalSound === "ㄹ" && next.initial === "ㄴ") {
    next.initial = "ㄹ"
  }
  if (next.initial === "ㄹ") {
    if (finalSound === "ㄴ") return "ㄹ"
    if (finalSound !== "ㄹ") next.initial = "ㄴ"
  }

  if (next.initial === "ㄴ" || next.initial === "ㅁ") {
    return NASAL[finalSound] ?? finalSound
  }
  if (next.initial === "ㄱ" && LIQUID_BEFORE_G.has(char)) return "ㄹ"

  return finalSound
}

function romanizeWord(word: string) {
  const syllables = Array.from(word, splitSyllable)
  let result = ""
  let previousCoda = ""

  for (const [index, syllable] of syllables.entries()) {
    const next = syllables[index + 1]
    const initial =
      previousCoda === "ㄹ" && syllable.initial === "ㄹ"
        ? "l"
        : ONSET[syllable.initial]
    const coda =
      next && syllable.final
        ? linkSyllables(syllable, next)
        : syllable.finalSound

    result += initial + syllable.vowel + CODA[coda]
    previousCoda = coda
  }

  return result
}

export function romanizeKorean(text: string): string {
  // Compose only modern Hangul, leaving non-Hangul text in its original form.
  return text
    .replace(
      /[\u1100-\u1112][\u1161-\u1175][\u11a8-\u11c2]?|[가-힣][\u11a8-\u11c2]/g,
      (syllable) => syllable.normalize("NFC")
    )
    .replace(/[가-힣]+/g, romanizeWord)
}
