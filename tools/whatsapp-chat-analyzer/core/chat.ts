import { openExport } from "@tool/whatsapp-chat-viewer/open-export"
import { dateOf, type DateOrder } from "@tool/whatsapp-chat-viewer/transcript"

export type Request = { file: File; order: DateOrder }
type Entry = [string, number]
export type Result =
  | {
      error:
        | "noTranscript"
        | "unrecognized"
        | "large"
        | "readError"
        | "onlyNotices"
    }
  | {
      order: DateOrder | undefined
      total: number
      notices: number
      days: number
      peak: Entry
      senders: Entry[]
      months: Entry[]
      hours: Entry[]
    }

function increment(map: Map<string, number>, key: string) {
  const count = (map.get(key) ?? 0) + 1
  map.set(key, count)
  return count
}

export async function analyze({ file, order }: Request): Promise<Result> {
  const chat = await openExport(file, order, 16 * 1024 * 1024).catch(
    (e: unknown) =>
      e instanceof RangeError ? ("large" as const) : ("readError" as const)
  )
  if (typeof chat === "string") return { error: chat }
  const days = new Map<string, number>()
  const senders = new Map<string, number>()
  const months = new Map<string, number>()
  const hours = new Map<string, number>()
  let total = 0
  let peak: Entry = ["", 0]
  for (const msg of chat.messages) {
    const sender = msg.sender?.replace(/\p{Bidi_Control}/gu, "").trim()
    if (!sender) continue
    total++
    const date = dateOf(msg, chat.dateOrder)
    increment(senders, sender)
    const count = increment(days, date)
    increment(months, date.slice(0, 7))
    increment(hours, msg.time.slice(0, 2))
    if (count > peak[1] || (count === peak[1] && date < peak[0]))
      peak = [date, count]
  }
  if (!total) return { error: "onlyNotices" }
  return {
    order: chat.ambiguous ? chat.dateOrder : undefined,
    total,
    notices: chat.messages.length - total,
    days: days.size,
    peak,
    senders: [...senders].sort((a, b) => b[1] - a[1]),
    months: [...months].sort(([a], [b]) => b.localeCompare(a)),
    hours: [...hours].sort(([a, x], [b, y]) => y - x || a.localeCompare(b)),
  }
}
