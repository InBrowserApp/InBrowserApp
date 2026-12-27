function line(cells: string[]) {
  const values = cells.map((value) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/[\\`*_[\]~|]/g, "\\$&")
      // GFM autolinks would include Markdown escapes in the URL itself.
      .replace(/\b(https?|ftp):(?=\/\/)/gi, "$1&#58;")
      .replace(/\b(www)\./gi, "$1&#46;")
      .replace(/^ | $/g, "&#32;")
      .replace(/\t/g, "&#9;")
      .replace(/\r\n?|\n/g, "<br>")
  )
  return "| " + values.join(" | ") + " |"
}

export function markdown(header: string[], rows: string[][]) {
  return [line(header), line(header.map(() => "---")), ...rows.map(line)].join(
    "\n"
  )
}
