export const size = 12

export function readWords(text: string, lang: string) {
  if (text.length > 2000) return { error: "long" } as const
  const words: string[][] = []
  const segmenter = new Intl.Segmenter(lang)
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    const word = line.replace(/\s+/gu, "").toLocaleUpperCase(lang).normalize()
    if (!word) continue
    const letters = Array.from(segmenter.segment(word), (part) => part.segment)
    if (
      letters.length < 2 ||
      letters.length > size ||
      letters.some((c) => !/^\p{L}[\p{L}\p{M}]*$/u.test(c) || c.length > 8)
    )
      return { error: "invalid", line: index + 1 } as const
    if (words.some((w) => w.join("") === word))
      return { error: "duplicate", line: index + 1 } as const
    words.push(letters)
    if (words.length > size) return { error: "many" } as const
  }
  return { words }
}

const random = (limit: number) => Math.floor(Math.random() * limit)
const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
] as const
const across = (word: string[]) =>
  /^[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(word[0]!) ? -1 : 1

function layout(words: string[][], all: boolean, rowsOnly: boolean) {
  const cells = Array<string>(size * size).fill("")
  const paths: number[][] = []
  const rows = Array.from({ length: size }, (_, i) => i)
  for (const word of words) {
    const horizontal = [across(word), 0] as const
    const choices = rowsOnly
      ? [horizontal]
      : all
        ? directions
        : [[0, 1] as const, horizontal]
    const last = word.length - 1
    let placed = false
    for (let attempt = 0; attempt < 100; attempt++) {
      const [dx, dy] = choices[random(choices.length)]!
      const x = random(size - Math.abs(dx) * last) + (dx < 0 ? last : 0)
      const y = rowsOnly
        ? rows.splice(random(rows.length), 1)[0]!
        : random(size - Math.abs(dy) * last) + (dy < 0 ? last : 0)
      const path = word.map((_, i) => (y + i * dy) * size + x + i * dx)
      if (path.some((cell, i) => cells[cell] && cells[cell] !== word[i]))
        continue
      for (const [i, cell] of path.entries()) cells[cell] = word[i]!
      paths.push(path)
      placed = true
      break
    }
    if (!placed) return null
  }
  return { cells, paths }
}

const latin = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const fillers: [RegExp, string][] = [
  [/\p{Script=Han}/u, "日月山川水火木金土花草森林星光天空大中小上下左右田白石"],
  [
    /\p{Script=Hiragana}/u,
    "あいうえおかきくけこさしすせそたちつてとなにぬねの",
  ],
  [
    /\p{Script=Katakana}/u,
    "アイウエオカキクケコサシスセソタチツテトナニヌネノ",
  ],
  [
    /\p{Script=Hangul}/u,
    "가나다라마바사아자차카타파하강산물꽃별달해빛눈봄여름",
  ],
  [/\p{Script=Arabic}/u, "ابتثجحخدذرزسشصضطظعغفقكلمنهوي"],
  [/\p{Script=Hebrew}/u, "אבגדהוזחטיכלמנסעפצקרשת"],
  [/\p{Script=Devanagari}/u, "कखगघचछजझटठडढतथदधनपफबभमयरलवशषसह"],
  [/\p{Script=Thai}/u, "กขคงจฉชซดตถทนบปผฝพฟมยรลวสหอ"],
  [/\p{Script=Cyrillic}/u, "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ"],
  [/\p{Script=Greek}/u, "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ"],
]

export function generate(words: string[][], all: boolean) {
  const sorted = [...words].sort((a, b) => b.length - a.length)
  // Even twelve full-length words fit when each gets a separate row.
  const { cells, paths } =
    layout(sorted, all, false) ?? layout(sorted, all, true)!
  const letters = words.flat()
  const extra =
    fillers.find(([script]) => script.test(letters[0]!))?.[1] ?? latin
  const pool = [...new Set([...letters, ...extra])]
  for (let i = 0; i < cells.length; i++)
    if (!cells[i]) cells[i] = pool[random(pool.length)]!
  return { cells, paths }
}
