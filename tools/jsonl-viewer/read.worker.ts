import { parseJsonLines, type ParsedJsonLines } from "./core/json-lines"

self.onmessage = async (event: MessageEvent<File>) => {
  let records: ParsedJsonLines | null = null
  try {
    const bytes = await event.data.arrayBuffer()
    // Keep a BOM for validation instead of silently removing it during decoding.
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
    records = parseJsonLines(decoder.decode(bytes))
  } catch {
    // The client keeps the previous input and shows a localized read error.
  }
  self.postMessage(records)
}
