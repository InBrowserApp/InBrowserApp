export const vcardStart = /^BEGIN[ \t]*:[ \t]*VCARD[ \t]*$/i
export const vcardEnd = /^END[ \t]*:[ \t]*VCARD[ \t]*$/i
const vcardVersion = /^VERSION[ \t]*:[ \t]*(2\.1|3\.0|4\.0)[ \t]*$/i
export const agentField =
  /^(?:[\w-]+\.)?AGENT(?:;[^:]*)?[ \t]*:[ \t]*(BEGIN[ \t]*:[ \t]*VCARD)?[ \t]*$/i
const quotedPrintable =
  /^[\w.-]+(?:;(?:[^:;"]|"[^"]*")*)*;ENCODING=(?:"QUOTED-PRINTABLE"|QUOTED-PRINTABLE)(?:[;:])/i

export async function readRecords<T>(
  file: Blob,
  project: (bytes: Blob, text: string, version: string, raw: Uint8Array) => T,
  maxCards = Infinity
): Promise<T[]> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  // The single-byte decoder keeps string offsets aligned with the original bytes,
  // including legacy vCards whose text is not UTF-8.
  const source = new TextDecoder("windows-1252").decode(bytes)
  const bom =
    bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf ? 3 : 0
  const cards: T[] = []
  let start = -1
  let version: string | undefined
  let nestedDepth = 0
  let agentPending = false
  let quoted = false
  let softWrap = false
  for (const match of source
    .slice(bom)
    .matchAll(/([^\r\n]*)(?:\r\n|[\r\n]|$)/g)) {
    const line = match[1]!
    const offset = match.index + bom
    if (softWrap) {
      softWrap = line.endsWith("=")
      continue
    }
    if (vcardStart.test(line)) {
      if (start === -1) {
        start = offset
        version = undefined
      } else {
        if (!agentPending) throw new Error("invalid")
        nestedDepth++
      }
      agentPending = false
      quoted = false
    } else if (vcardEnd.test(line)) {
      agentPending = false
      quoted = false
      if (nestedDepth > 0) {
        nestedDepth--
        continue
      }
      if (start === -1 || !version) throw new Error("invalid")
      if (cards.length >= maxCards) throw new RangeError("too many cards")
      const contentEnd = offset + line.length
      const end = offset + match[0].length
      const record = file.slice(start, end)
      cards.push(
        project(
          end === contentEnd ? new Blob([record, "\r\n"]) : record,
          source.slice(start, contentEnd),
          version,
          bytes.subarray(start, contentEnd)
        )
      )
      start = -1
    } else if (start !== -1) {
      if (nestedDepth === 0) version ??= vcardVersion.exec(line)?.[1]
      const agent = agentField.exec(line)
      agentPending = Boolean(agent && !agent[1])
      if (agent?.[1]) nestedDepth++
      if (!/^[ \t]/.test(line)) quoted = quotedPrintable.test(line)
      softWrap = quoted && line.endsWith("=")
    } else if (line.trim()) {
      throw new Error("invalid")
    }
  }
  if (start !== -1 || !cards.length) throw new Error("invalid")
  return cards
}
