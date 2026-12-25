export type Position = "contains" | "starts" | "ends"
type Options = {
  lang: string
  position: Position
  remove: boolean
  caseSensitive: boolean
}

export function filterLines(
  input: string,
  query: string,
  { position, remove, caseSensitive, lang }: Options
) {
  if (!input || !query) return null
  const lines = input.split(/\r\n?|\n/)
  if (lines.at(-1) === "") lines.pop()
  const key = (text: string) =>
    caseSensitive ? text : text.toLocaleLowerCase(lang)
  const needle = key(query)
  const kept = lines.filter((line) => {
    const value = key(line)
    const match =
      position === "starts"
        ? value.startsWith(needle)
        : position === "ends"
          ? value.endsWith(needle)
          : value.includes(needle)
    return match !== remove
  })
  // A final empty line needs a terminator to be distinguishable from no line.
  const text = kept.join("\n") + (kept.at(-1) === "" ? "\n" : "")
  return { text, kept: kept.length, total: lines.length }
}
