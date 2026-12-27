type RisRecord = Record<string, string | string[]> & { TY: string }

const tagPattern = /^([A-Z][A-Z0-9])[ \t]+-(?:[ \t]+(.*))?$/s

// A field can start on the line after its tag, including for repeated tags.
function* fields(text: string) {
  let field: { tag: string; value: string } | undefined
  for (const [raw] of text.matchAll(/[^\r\n]+/g)) {
    const line = raw.trim()
    if (!line) continue
    const match = line.match(tagPattern)
    if (match) {
      if (field) yield field
      field = { tag: match[1]!, value: match[2] ?? "" }
    } else {
      if (!field) throw new Error("Unexpected RIS continuation")
      field.value = field.value ? field.value + " " + line : line
    }
  }
  if (field) yield field
}

export function readRisRecords(text: string): RisRecord[] {
  const records: RisRecord[] = []
  let record: RisRecord | undefined
  for (const { tag, value } of fields(text)) {
    if (tag === "TY") {
      if (record || !value) throw new Error("Invalid RIS record start")
      record = { TY: value }
    } else if (!record) {
      throw new Error("Missing RIS record start")
    } else if (tag === "ER") {
      if (value) throw new Error("Invalid RIS record end")
      records.push(record)
      record = undefined
    } else if (value) {
      const previous = record[tag]
      if (Array.isArray(previous)) previous.push(value)
      else record[tag] = previous ? [previous, value] : value
    }
  }
  if (record) throw new Error("Missing RIS record end")
  return records
}
