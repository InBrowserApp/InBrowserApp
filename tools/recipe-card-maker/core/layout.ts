export const blank = {
  name: "",
  serves: "",
  time: "",
  ingredients: "",
  steps: "",
}
export type Recipe = typeof blank

// Measure complete lines so kerning and complex-script shaping are included.
// Only split inside a word when the word itself cannot fit the column.
export function wrap(
  text: string,
  lang: string,
  fits: (value: string) => boolean
) {
  const words = new Intl.Segmenter(lang, { granularity: "word" })
  const graphemes = new Intl.Segmenter(lang, { granularity: "grapheme" })
  const lines: string[] = []
  for (const paragraph of text.trim().split(/\r\n?|\n/)) {
    let line = ""
    for (const { segment } of words.segment(
      paragraph.trim().replace(/\s+/g, " ")
    )) {
      if (fits(line + segment)) {
        line += segment
        continue
      }
      if (line.trim()) lines.push(line.trim())
      line = segment.trimStart()
      if (!fits(line)) {
        line = ""
        for (const { segment: part } of graphemes.segment(segment)) {
          if (!fits(line + part)) {
            if (!fits(part)) return
            lines.push(line)
            line = ""
          }
          line += part
        }
      }
    }
    lines.push(line.trim())
  }
  return lines
}

export function layout(
  input: Recipe,
  small: boolean,
  lang: string,
  serves: string,
  time: string
) {
  const { ingredients, steps } = input
  if (ingredients.length + steps.length > 10000)
    return { error: "limit" } as const
  const width = small ? 480 : 576
  const height = small ? 288 : 384
  const rows = small ? 8 : 12
  const split = Math.round(width * 0.4)
  const ctx = document.createElement("canvas").getContext("2d")!
  const sizes = { name: 0, serves: 0, time: 0 }
  for (const key of ["name", "serves", "time"] as const) {
    const title = key === "name"
    const available = title ? width - 125 : width / 2 - 34
    const text = title
      ? input.name
      : (key === "serves" ? serves : time) + "   " + input[key]
    ctx.font = (title ? "bold " : "") + "100px Arial, sans-serif"
    sizes[key] = Math.min(
      title ? (small ? 20 : 23) : 14,
      (available * 96) / ctx.measureText(text).width
    )
    if (sizes[key] < 13) return { error: "long", field: key } as const
  }
  ctx.font = "14px Arial, sans-serif"
  const column = (text: string, space: number) =>
    wrap(text, lang, (s) => ctx.measureText(s).width <= space - 8)
  const left = column(ingredients, split - 36)
  const right = column(steps, width - split - 36)
  if (!left || !right || Math.max(left.length, right.length) > rows * 60)
    return { error: "overflow" } as const
  const count = Math.ceil(Math.max(left.length, right.length) / rows)
  return { width, height, rows, split, sizes, left, right, count }
}
