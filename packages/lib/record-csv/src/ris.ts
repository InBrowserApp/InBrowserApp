type RisRecord = Record<string, string | string[]> & { TY: string }

const tagPattern = /^([A-Z][A-Z0-9])[ \t]+-[ \t]+(.*)$/

export function readRisRecords(text: string): RisRecord[] {
  const records: RisRecord[] = []
  let record: RisRecord | undefined
  let tag = ""
  for (const rawLine of text.split(/\r\n?|\n/)) {
    const line = rawLine.trim()
    if (!line) continue
    const field = line.match(tagPattern)
    if (/^ER[ \t]+-$/.test(line)) {
      if (!record) throw new Error("Unexpected RIS record end")
      records.push(record)
      record = undefined
    } else if (field?.[1] === "TY") {
      if (record) throw new Error("Missing RIS record end")
      record = { TY: field[2]! }
      tag = "TY"
    } else {
      if (!record) throw new Error("Missing RIS record start")
      if (field) {
        tag = field[1]!
        const previous = record[tag]
        const value = field[2]!
        if (Array.isArray(previous)) previous.push(value)
        else record[tag] = previous ? [previous, value] : value
      } else if (!/^[A-Z][A-Z0-9][ \t]+-$/.test(line)) {
        const previous = record[tag]!
        if (Array.isArray(previous)) previous[previous.length - 1] += " " + line
        else record[tag] = previous + " " + line
      }
    }
  }
  if (record) throw new Error("Missing RIS record end")
  return records
}
