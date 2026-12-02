import Papa from "papaparse"

export async function readCsv(file: File) {
  if (!/\.csv$/i.test(file.name)) return null

  let text: string
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return null
  }

  // XML 1.0 excludes these control characters from Word document text.
  // oxlint-disable-next-line no-control-regex
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/u.test(text))
    return null

  const directive = /^sep=([,;])(?:\r\n|\r|\n)/i.exec(text)
  if (directive) text = text.slice(directive[0].length)
  const parsed = Papa.parse<string[]>(text, {
    delimiter: directive?.[1] ?? "",
    delimitersToGuess: [",", ";"],
  })
  if (parsed.errors.some(({ type }) => type === "Quotes")) return null

  const [header, ...rows] = parsed.data
  if (
    /\r\n$|[\r\n]$/.test(text) &&
    rows.at(-1)?.length === 1 &&
    rows.at(-1)?.[0] === ""
  )
    rows.pop()
  if (!header || !rows.length) return null

  const columns = header.map((cell) => cell.trim())
  if (
    columns.some((column) => !column) ||
    new Set(columns).size !== columns.length
  )
    return null
  if (rows.some((row) => row.length !== columns.length)) return null

  return { columns, rows }
}
