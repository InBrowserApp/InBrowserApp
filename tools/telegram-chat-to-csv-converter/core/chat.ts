import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Request = { file: File; index?: number }
type Selection = { chats: string[]; index: number }
export type Result = { selection?: Selection; skipped?: number } & (
  | { error: "large" | "empty" | "error" }
  | { total: number; preview: string[][]; file: Blob; skipped: number }
)
const limit = 64 * 1024 * 1024
type Item = Record<string, unknown>
type Chat = Item & { messages: unknown[] }
function object(value: unknown): value is Item {
  return !!value && typeof value === "object"
}
function chat(value: unknown): value is Chat {
  return object(value) && Array.isArray(value.messages)
}
function list(value: unknown): Chat[] {
  return object(value) && Array.isArray(value.list)
    ? value.list.filter(chat)
    : []
}
function field(value: unknown) {
  return typeof value === "string" || Number.isSafeInteger(value)
    ? String(value)
    : ""
}
// Only walk visible content. Link destinations, old revisions and button actions stay out.
const contentKeys = [
  "title",
  "author",
  "text",
  "source",
  "formula",
  "block",
  "blocks",
  "items",
  "rows",
  "cells",
  "buttons",
  "caption",
  "credit",
]
function body(value: unknown, depth = 0, separator = ""): string {
  if (depth > 64) throw new RangeError()
  if (Array.isArray(value))
    return value.map((part) => body(part, depth + 1)).join(separator)
  if (!object(value)) return field(value)
  const parts: string[] = []
  for (const key of contentKeys) {
    if (value[key] === undefined) continue
    const part = body(value[key], depth + 1, key === "text" ? "" : "\n")
    if (part) parts.push(part)
  }
  return parts.join("\n")
}
function shorten(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}
const headers = [
  "chat_id",
  "chat_name",
  "chat_type",
  "message_id",
  "type",
  "date",
  "date_unixtime",
  "sender",
  "sender_id",
  "text",
  "action",
  "reply_to_message_id",
  "reply_to_peer_id",
  "media_type",
  "media_path",
  "file_name",
  "edited",
  "forwarded_from",
]
function exportChat(selected: Chat) {
  const prefix = [selected.id, selected.name, selected.type].map(field)
  const chunks: Blob[] = []
  const preview: string[][] = []
  let batch = [headers],
    size = 3,
    length = 0,
    total = 0,
    skipped = 0
  function flush() {
    const [first, ...rest] = batch
    const chunk = new Blob([
      writeCsv(
        first!,
        rest,
        /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
      ),
    ])
    size += chunk.size
    if (size > limit) throw new RangeError()
    chunks.push(chunk)
    batch = []
    length = 0
  }
  for (const item of selected.messages) {
    if (
      !object(item) ||
      !/^[1-9]\d*$/.test(field(item.id)) ||
      typeof item.date !== "string" ||
      !item.date.trim() ||
      (item.type !== "message" && item.type !== "service")
    ) {
      skipped++
      continue
    }
    const service = item.type === "service"
    const sender = field(service ? item.actor : item.from)
    const text =
      body(item.text) || body(item.text_entities) || body(item.rich_message)
    const path = field(item.photo) || field(item.file)
    const action = field(item.action)
    if (total < 10)
      preview.push([item.date, sender, text || action || path].map(shorten))
    const row = [
      ...prefix,
      item.id,
      item.type,
      item.date,
      item.date_unixtime,
      sender,
      service ? item.actor_id : item.from_id,
      text,
      action,
      item.reply_to_message_id ??
        (service
          ? (item.message_id ?? item.game_message_id ?? item.invoice_message_id)
          : undefined),
      item.reply_to_peer_id,
      item.media_type,
      path,
      item.file_name,
      item.edited,
      item.forwarded_from,
    ].map(field)
    for (const cell of row) length += cell.length
    batch.push(row.map(guardCsvDelimiters))
    total++
    if (length >= 262144 || batch.length >= 1000) flush()
  }
  if (!total) return { error: "empty", skipped } as const
  if (batch.length) flush()
  return {
    total,
    skipped,
    preview,
    file: new Blob(["\uFEFF", ...chunks], { type: "text/csv;charset=utf-8" }),
  }
}
export async function convert({ file, index }: Request): Promise<Result> {
  if (file.size > limit) return { error: "large" }
  let selection: Selection | undefined
  try {
    const root: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
    )
    if (!object(root)) return { error: "empty" }
    const all = chat(root)
      ? [root]
      : list(root.chats).concat(list(root.left_chats))
    if (all.length > 10000) return { error: "large" }
    index ??= Math.max(
      0,
      all.findIndex((c) => c.messages.length)
    )
    const selected = all[index]
    if (!selected) return { error: "empty" }
    const chats = all.map((c, i) =>
      [i + 1, shorten(field(c.name) || field(c.type)), shorten(field(c.id))]
        .filter(Boolean)
        .join(" · ")
    )
    selection = { chats, index }
    return { selection, ...exportChat(selected) }
  } catch (e) {
    return { selection, error: e instanceof RangeError ? "large" : "error" }
  }
}
