export type Card = {
  bytes: Blob
  key: string
}

export type ReadRequest = { id: number; file: File }[]
export type ReadReply = { id: number; cards: Card[] | "unreadable" }

const vcardStart = /^BEGIN[ \t]*:[ \t]*VCARD[ \t]*$/i
const vcardEnd = /^END[ \t]*:[ \t]*VCARD[ \t]*$/i
const vcardVersion = /^VERSION[ \t]*:[ \t]*(2\.1|3\.0|4\.0)[ \t]*$/i
const agentField =
  /^(?:[\w-]+\.)?AGENT(?:;[^:]*)?[ \t]*:[ \t]*(BEGIN[ \t]*:[ \t]*VCARD)?[ \t]*$/i
const quotedPrintable =
  /^[\w.-]+(?:;(?:[^:;"]|"[^"]*")*)*;ENCODING=(?:"QUOTED-PRINTABLE"|QUOTED-PRINTABLE)(?:[;:])/i

export async function readCards(file: Blob): Promise<Card[]> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  // The single-byte decoder keeps string offsets aligned with the original bytes,
  // including legacy vCards whose text is not UTF-8.
  const source = new TextDecoder("windows-1252").decode(bytes)
  const bom =
    bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf ? 3 : 0
  const cards: Card[] = []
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
      const contentEnd = offset + line.length
      const end = offset + match[0].length
      const record = file.slice(start, end)
      const key = source.slice(start, contentEnd).replace(/\r\n?/g, "\n")
      cards.push({
        bytes: end === contentEnd ? new Blob([record, "\r\n"]) : record,
        key: version === "2.1" ? key : key.replace(/\n[ \t]/g, ""),
      })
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

export function mergeCards(cards: readonly Card[], deduplicate: boolean) {
  if (!deduplicate) {
    return { output: cards.map((card) => card.bytes), duplicates: 0 }
  }
  const seen = new Set<string>()
  const output: Blob[] = []
  for (const card of cards) {
    if (seen.has(card.key)) continue
    seen.add(card.key)
    output.push(card.bytes)
  }
  return { output, duplicates: cards.length - output.length }
}
