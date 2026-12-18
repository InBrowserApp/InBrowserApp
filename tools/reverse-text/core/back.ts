export const modes = ["all", "each", "words", "lines"] as const
export type Mode = (typeof modes)[number]

function reverseRows(text: string) {
  const rows = text.split("\n")
  if (text.endsWith("\n")) {
    rows.pop()
    return rows.reverse().join("\n") + "\n"
  }
  return rows.reverse().join("\n")
}

function reverseWords(line: string) {
  const words = line.match(/\S+/gu)
  return line.replace(/\S+/gu, () => words!.pop()!)
}

export function reverse(text: string, mode: Mode) {
  if (!text) return { value: "" }
  if (text.length > 50000) return { error: "long" } as const
  if (mode === "lines") return { value: reverseRows(text) }
  if (mode === "words")
    return { value: text.split("\n").map(reverseWords).join("\n") }
  if (typeof Intl.Segmenter !== "function")
    return { error: "unsupported" } as const
  const segments = new Intl.Segmenter().segment(text)
  const value = Array.from(segments, (part) => part.segment)
    .reverse()
    .join("")
  // The reversed string includes every newline, even at the edges.
  return {
    value: mode === "all" ? value : value.split("\n").reverse().join("\n"),
  }
}
