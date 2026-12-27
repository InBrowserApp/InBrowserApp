export const alignments = { left: "l", center: "c", right: "r" }
export const defaults = { align: "l", columnHeaders: true, rules: false }

const symbols: Record<string, string> = {
  "\\": "\\textbackslash{}",
  "^": "\\textasciicircum{}",
  "~": "\\textasciitilde{}",
  "|": "\\textbar{}",
  "<": "\\textless{}",
  ">": "\\textgreater{}",
  '"': "\\texttt{\\char34}",
}

function escapeCell(text: string) {
  // Escape in one pass so inserted commands never get escaped again.
  const escaped = text
    .replace(/[\p{Cc}\u2028\u2029]+/gu, " ")
    .replace(/[\\&%$#_{}^~|<>"]/g, (c) => symbols[c] ?? "\\" + c)
    // Prevent TeX ligatures, including inverted punctuation before a backtick.
    .replace(/([-`'])(?=\1)/g, "$1{}")
    .replace(/([!?])(?=`)/g, "$1{}")
  // LaTeX reads [length] and * after a row break as arguments to \\.
  return /^ *(?:\[|\*)/.test(escaped) ? "{}" + escaped : escaped
}

export function format(records: string[][], options: typeof defaults) {
  const { align, columnHeaders, rules } = options
  const columns = align.repeat(records[0]!.length)
  const lines = [
    "\\begin{tabular}{" + columns + "}",
    rules ? "\\toprule" : "\\hline",
  ]
  records.forEach((row, i) => {
    const header = columnHeaders && i === 0
    const cells = row.map((cell) => {
      const text = escapeCell(cell)
      return header ? "\\textbf{" + text + "}" : text
    })
    lines.push(cells.join(" & ") + " \\\\")
    if (header && records.length > 1)
      lines.push(rules ? "\\midrule" : "\\hline")
  })
  lines.push(rules ? "\\bottomrule" : "\\hline", "\\end{tabular}")
  return lines.join("\n")
}
