import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Request = { file: File; index?: number }
export type Result = { chats?: string[]; index?: number; skipped?: number } & (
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
function body(value: unknown) {
  if (!Array.isArray(value)) return field(value)
  return value.map((part) => field(object(part) ? part.text : part)).join("")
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
    const text = body(item.text ?? item.text_entities)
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
      item.reply_to_message_id,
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
  let chats: string[] | undefined
  try {
    const root: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
    )
    if (!object(root)) return { error: "empty" }
    const all = chat(root)
      ? [root]
      : list(root.chats).concat(list(root.left_chats))
    index ??= Math.max(
      0,
      all.findIndex((c) => c.messages.length)
    )
    const selected = all[index]
    if (!selected) return { error: "empty" }
    chats = all.map((c, i) =>
      [i + 1, shorten(field(c.name) || field(c.type)), shorten(field(c.id))]
        .filter(Boolean)
        .join(" · ")
    )
    return { chats, index, ...exportChat(selected) }
  } catch (e) {
    return { chats, index, error: e instanceof RangeError ? "large" : "error" }
  }
}
