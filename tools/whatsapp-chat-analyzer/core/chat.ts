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
  map.set(key, (map.get(key) ?? 0) + 1)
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
  for (let h = 0; h < 24; h++) hours.set(String(h).padStart(2, "0"), 0)
  let total = 0
  let peak: Entry = ["", 0]
  for (const msg of chat.messages) {
    if (!msg.sender) continue
    total++
    const date = dateOf(msg, chat.dateOrder)
    increment(senders, msg.sender)
    increment(days, date)
    increment(months, date.slice(0, 7))
    increment(hours, msg.time.slice(0, 2))
    const count = days.get(date)!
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
    hours: [...hours],
  }
}
