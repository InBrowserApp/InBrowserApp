export const alphabet = {
  A: "Alfa",
  B: "Bravo",
  C: "Charlie",
  D: "Delta",
  E: "Echo",
  F: "Foxtrot",
  G: "Golf",
  H: "Hotel",
  I: "India",
  J: "Juliett",
  K: "Kilo",
  L: "Lima",
  M: "Mike",
  N: "November",
  O: "Oscar",
  P: "Papa",
  Q: "Quebec",
  R: "Romeo",
  S: "Sierra",
  T: "Tango",
  U: "Uniform",
  V: "Victor",
  W: "Whiskey",
  X: "X-ray",
  Y: "Yankee",
  Z: "Zulu",
}
export const extra = {
  0: "Zero",
  1: "One",
  2: "Two",
  3: "Three",
  4: "Four",
  5: "Five",
  6: "Six",
  7: "Seven",
  8: "Eight",
  9: "Nine",
  "@": "At",
  ".": "Dot",
  "-": "Dash",
  _: "Underscore",
  "+": "Plus",
  "/": "Slash",
  "'": "Apostrophe",
}
const words = new Map(Object.entries({ ...alphabet, ...extra }))
const characters = new Map([...words].map(([c, w]) => [w.toLowerCase(), c]))
characters.set("alpha", "A")
characters.set("juliet", "J")
characters.set("xray", "X")
characters.set("niner", "9")

export type Mode = "encode" | "decode"
type Translation =
  | { value: string; error?: never }
  | {
      error: "unsupported" | "unknown" | "long"
      position?: number
      value?: never
    }

export function translate(raw: string, mode: Mode): Translation {
  if (raw.length > (mode === "encode" ? 200 : 2500)) return { error: "long" }
  if (mode === "encode") {
    const tokens: string[] = []
    let space = false
    for (let i = 0; i < raw.length; i++) {
      const c = raw[i]!
      if (/\s/.test(c)) {
        space = true
        continue
      }
      const word = words.get(/[a-z]/.test(c) ? c.toUpperCase() : c)
      if (!word) return { error: "unsupported", position: i + 1 }
      if (space && tokens.length) tokens.push("/")
      tokens.push(word)
      space = false
    }
    return { value: tokens.join(" ") }
  }
  let value = ""
  let position = 0
  for (const group of raw.split("/")) {
    const tokens = group.match(/\S+/g)
    if (!tokens) continue
    if (value) value += " "
    for (const token of tokens) {
      position++
      const c =
        /^[A-Za-z-]+$/.test(token) && characters.get(token.toLowerCase())
      if (!c) return { error: "unknown", position }
      value += c
    }
  }
  if (value.length > 200) return { error: "long" }
  return { value }
}
