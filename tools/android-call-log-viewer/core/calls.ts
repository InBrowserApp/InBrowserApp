import { SaxesParser } from "saxes"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

const maxCalls = 100000
export const types = [
  "other",
  "incoming",
  "outgoing",
  "missed",
  "voicemail",
  "rejected",
  "blocked",
  "external",
] as const
export type Call = {
  date: string
  number: string
  contact: string
  duration: number
  type: string
  presentation: string
  kind: (typeof types)[number]
}
export type Result =
  | { error: "large" | "invalid" | "empty" | "error" }
  | { calls: Call[] }

function invalid(): never {
  throw Error("Invalid call log")
}
export async function convert(file: File): Promise<Result> {
  if (file.size > 32 * 1024 * 1024) return { error: "large" }
  const parser = new SaxesParser()
  const calls: Call[] = []
  let count: string | undefined
  let depth = 0
  parser.on("doctype", invalid)
  parser.on("cdata", invalid)
  parser.on("text", (s) => {
    if (s.trim()) invalid()
  })
  parser.on("opentag", ({ name, attributes: a }) => {
    depth++
    if (depth === 1 && name === "calls") {
      count = a.count
      return
    }
    if (depth !== 2 || name !== "call") invalid()
    const {
      date,
      number,
      type,
      duration,
      presentation = "",
      contact_name: contact = "",
    } = a
    if (
      number == null ||
      !date ||
      !/^\d{1,15}$/.test(date) ||
      Number(date) > 253402300799999 ||
      !duration ||
      !/^\d{1,10}$/.test(duration) ||
      !type ||
      !/^\d{1,10}$/.test(type) ||
      (presentation && !/^\d{1,10}$/.test(presentation))
    )
      invalid()
    calls.push({
      date,
      number,
      type,
      contact,
      duration: Number(duration),
      presentation,
      kind: types[Number(type)] ?? "other",
    })
    if (calls.length > maxCalls) invalid()
  })
  parser.on("closetag", () => {
    depth--
  })
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true })
    const step = 256 * 1024
    for (let i = 0; i < file.size; i += step) {
      const chunk = await file.slice(i, i + step).arrayBuffer()
      parser.write(decoder.decode(chunk, { stream: true }))
    }
    parser.write(decoder.decode()).close()
    if (
      count !== undefined &&
      (!/^\d+$/.test(count) || Number(count) !== calls.length)
    )
      invalid()
  } catch (error) {
    if (error instanceof DOMException) return { error: "error" }
    return { error: calls.length > maxCalls ? "large" : "invalid" }
  }
  if (!calls.length) return { error: "empty" }
  return { calls: calls.sort((a, b) => Number(b.date) - Number(a.date)) }
}
export function utc(c: Call) {
  return new Date(Number(c.date)).toISOString()
}
export function clock(seconds: number) {
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((v) => String(v).padStart(2, "0"))
    .join(":")
}
export function csv(calls: Call[]) {
  const headers = [
    "date_utc",
    "date_ms",
    "number",
    "contact_name",
    "call_type",
    "type",
    "duration_seconds",
    "presentation",
  ]
  const rows = calls.map((c) => [
    utc(c),
    c.date,
    guardCsvDelimiters(c.number),
    guardCsvDelimiters(c.contact),
    c.kind,
    c.type,
    c.duration,
    c.presentation,
  ])
  return new Blob(
    [
      "\uFEFF",
      writeCsv(
        headers,
        rows,
        /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-\t\r\n＝＋－＠]/u
      ),
    ],
    { type: "text/csv;charset=utf-8" }
  )
}
