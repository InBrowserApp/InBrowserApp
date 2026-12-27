export const inputLimit = 100000
export function convert(
  text: string,
  width: number,
  leading: boolean,
  expand: boolean
) {
  let output = ""
  let count = 0
  let column = 0
  let indent = true
  let spaces = 0
  function flush() {
    if (!spaces) return
    // Replace only runs that actually get shorter at the chosen tab stops.
    const rest = column % width
    const stops =
      Math.floor(column / width) - Math.floor((column - spaces) / width)
    if (stops + rest < spaces) {
      output += "\t".repeat(stops) + " ".repeat(rest)
      count += stops
    } else output += " ".repeat(spaces)
    spaces = 0
  }
  for (const ch of text) {
    const active = indent || !leading
    if (ch === " " && active && !expand) {
      spaces++
      column++
      continue
    }
    flush()
    if (ch === "\t") {
      const advance = width - (column % width)
      column += advance
      if (active && expand) {
        output += " ".repeat(advance)
        count++
      } else output += ch
    } else {
      output += ch
      if (ch === "\n" || ch === "\r") {
        column = 0
        indent = true
      } else {
        column++
        if (ch !== " ") indent = false
      }
    }
  }
  flush()
  return { output, count }
}
