import { parse } from "papaparse"
import { findHeader, tableFor } from "./data"
import type { Sheet } from "./data"

const delimiters = [",", ";", "\t"]

const legacyEncodings: Record<string, string> = {
  "zh-CN": "gb18030",
  "zh-TW": "big5",
  ja: "shift_jis",
  ko: "euc-kr",
  ru: "windows-1251",
  tr: "windows-1254",
}

function decode(bytes: ArrayBuffer, lang: string) {
  const [first, second] = new Uint8Array(
    bytes,
    0,
    Math.min(bytes.byteLength, 2)
  )
  if (first === 0xff && second === 0xfe)
    return new TextDecoder("utf-16le").decode(bytes)
  if (first === 0xfe && second === 0xff)
    return new TextDecoder("utf-16be").decode(bytes)
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder(legacyEncodings[lang] ?? "windows-1252").decode(
      bytes
    )
  }
}

function detectDelimiter(text: string) {
  let best: { delimiter: string; score: number } | undefined
  for (const delimiter of delimiters) {
    const { data } = parse<string[]>(text, { delimiter, preview: 40 })
    const { headers, mapping, entries } = tableFor(data, findHeader(data))
    const matching = entries.filter(
      (row) => row.length === headers.length
    ).length
    const recognized =
      mapping.date >= 0 &&
      (mapping.amount >= 0 || mapping.in >= 0 || mapping.out >= 0)
    const score = (recognized ? 100 : 0) + (headers.length > 1 ? matching : 0)
    if (!best || score > best.score) best = { delimiter, score }
  }
  return best?.score ? best.delimiter : ""
}

export function readCsv(bytes: ArrayBuffer, lang = "en"): Sheet[] {
  let text = decode(bytes, lang)
  if (text.includes("\0")) throw new Error("Invalid CSV")
  const sep = /^sep=([,;\t])(\r\n|\n|\r)/i.exec(text)
  if (sep) text = sep[2]! + text.slice(sep[0].length)
  const delimiter = sep?.[1] ?? detectDelimiter(text)
  const result = parse<string[]>(text, {
    delimiter,
    delimitersToGuess: delimiters,
  })
  if (result.errors.some(({ type }) => type === "Quotes"))
    throw new Error("Invalid CSV quoting")
  return [{ name: "", rows: result.data }]
}
