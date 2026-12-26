export const limit = 5 * 1024 * 1024

// Keep localized dates, locations and annotation types together as plain text.
function literal(text: string) {
  return (
    text
      // Backslashes inside GFM autolinks become part of the destination.
      .replace(
        /(?:https?:\/\/|www\.)[^\s<>\\[\]\x60]+|%%|[\\*_\x60[\]<>#~|$&]/gi,
        (token, offset: number) => {
          if (token.length === 1) return "\\" + token
          // Obsidian hides text between pairs of percent signs in reading view.
          if (token === "%%") return "\\%\\%"
          // Keep escapes for adjacent tags and citations out of the link.
          if (/[<>[\]\\\x60]/.test(text.charAt(offset + token.length))) {
            // Without an explicit scheme, keep the address as literal text.
            return /^www\./i.test(token)
              ? token.replace(".", "\\.")
              : "<" + token + ">"
          }
          return token
        }
      )
      .replace(/^([ \t]*)(\d{1,9})?([.)+=-])(?=\s|$|[-=])/gm, "$1$2\\$3")
      // Indentation after a blank line would turn escaped prose into code.
      .replace(/^ {4}/gm, "&#32;   ")
      .replace(/^( {0,3})\t/gm, "$1&#9;")
  )
}

export function parse(source: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source.trim()) return null
  const books = new Map<string, string[]>()
  const skipped: number[] = []
  let number = 0
  for (const raw of source
    .replace(/\r\n?/g, "\n")
    .split(/^[ \t]*={10}[ \t]*$/m)) {
    const block = raw.trim()
    if (!block) continue
    if (++number > 20000) return { error: "large" } as const
    const lines = block.split("\n", 2)
    const title = lines[0]!.trim()
    const metadata = lines[1]?.trim().match(/^[-–—]\s*(.+)$/u)?.[1]
    if (!metadata) {
      skipped.push(number)
      continue
    }
    const text = block.slice(lines[0]!.length + lines[1]!.length + 2).trim()
    const entry =
      "- " +
      literal(metadata) +
      (text ? "\n\n> " + literal(text).replaceAll("\n", "  \n> ") : "")
    const group = books.get(title)
    if (group) group.push(entry)
    else books.set(title, [entry])
    if (books.size > 2000) return { error: "large" } as const
  }
  if (!books.size) return { error: "format" } as const
  return { books, skipped }
}

export function markdown(books: Map<string, string[]>, selected: string) {
  const sections: string[] = []
  let count = 0
  for (const [title, entries] of books) {
    if (selected && title !== selected) continue
    count += entries.length
    sections.push("## " + literal(title) + "\n\n" + entries.join("\n\n"))
  }
  return { text: sections.join("\n\n") + "\n", count }
}
