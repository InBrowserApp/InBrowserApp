import Papa from "papaparse"

export type Order = "mdy" | "dmy"
export type Request = { file: File; order?: Order }
const dayMs = 86400000

function date(year: number, month: number, day: number) {
  if (year < 2000 || year > 2099 || month < 1 || month > 12 || day < 1) return
  const time = Date.UTC(year, month - 1, day)
  return new Date(time).getUTCMonth() === month - 1 ? time : undefined
}

function readDate(raw: string) {
  if (raw.length > 64) return
  const text = raw
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[０-９．／－]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) % 16))
  const iso = /^(\d{4})([./-])(\d{1,2})\2(\d{1,2})$/.exec(text)
  if (iso) {
    const time = date(Number(iso[1]), Number(iso[3]), Number(iso[4]))
    return { mdy: time, dmy: time }
  }
  const parts = /^(\d{1,2})([./-])(\d{1,2})\2(\d{2}|\d{4})$/.exec(text)
  if (!parts) return
  const year = Number(parts[4]) + (parts[4]!.length === 2 ? 2000 : 0)
  const a = Number(parts[1]),
    b = Number(parts[3])
  return { mdy: date(year, a, b), dmy: date(year, b, a) }
}

type Day = { time: number; titles: string[] }
function summarize(days: Day[]) {
  const months = Array<number>(12).fill(0)
  const titles = new Set<string>()
  let entries = 0,
    run = 0,
    streak = 0,
    previous = 0
  for (const { time, titles: items } of days) {
    entries += items.length
    for (const item of items) titles.add(item)
    const month = new Date(time).getUTCMonth()
    months[month] = months[month]! + items.length
    run = time - previous === dayMs ? run + 1 : 1
    streak = Math.max(streak, run)
    previous = time
  }
  const busy = days
    .slice()
    .sort((a, b) => b.titles.length - a.titles.length || b.time - a.time)
    .slice(0, 5)
    .map(({ time, titles }) => ({
      time,
      count: titles.length,
      titles: titles
        .slice(0, 10)
        .map((title) => title.replace(/^(.{512}).+$/su, "$1…")),
    }))
  return {
    entries,
    titles: titles.size,
    days: days.length,
    streak,
    months,
    busy,
  }
}
export type History = Map<string, ReturnType<typeof summarize>>
type ErrorKey = "invalid" | "limit" | "dates" | "empty"
export type Result = History | ErrorKey | { sample: string }

export function parse(source: string, order?: Order): Result {
  const rows: {
    title: string
    mdy: number | undefined
    dmy: number | undefined
  }[] = []
  let header = false,
    canMDY = true,
    canDMY = true,
    sample = ""
  let error: ErrorKey | undefined
  Papa.parse<string[]>(source, {
    delimiter: source.split(/[\r\n]/, 1)[0]!.includes(";") ? ";" : ",",
    skipEmptyLines: true,
    step({ data, errors }, parser) {
      const title = data[0]?.trim(),
        raw = data[1]?.trim()
      if (errors.length || data.length !== 2 || !title || !raw) {
        error = "invalid"
        return parser.abort()
      }
      const parsed = readDate(raw)
      if (!header) {
        if (parsed) {
          error = "invalid"
          return parser.abort()
        }
        header = true
        return
      }
      if (rows.length >= 100000) {
        error = "limit"
        return parser.abort()
      }
      if (!parsed?.mdy) canMDY = false
      if (!parsed?.dmy) canDMY = false
      if (!parsed || (!canMDY && !canDMY)) {
        error = "dates"
        return parser.abort()
      }
      if (!sample && parsed.mdy !== parsed.dmy) sample = raw
      rows.push({ title, ...parsed })
    },
  })
  if (error) return error
  if (!rows.length) return "empty"
  if (!order && sample && canMDY && canDMY) return { sample }
  const selected = order ?? (canMDY ? "mdy" : "dmy")
  if (selected === "mdy" ? !canMDY : !canDMY) return "dates"
  const groups = new Map<number, string[]>()
  for (const row of rows) {
    const time = row[selected]!
    const titles = groups.get(time)
    if (titles) titles.push(row.title)
    else groups.set(time, [row.title])
  }
  const days = Array.from(groups, ([time, titles]) => ({ time, titles })).sort(
    (a, b) => a.time - b.time
  )
  const years = new Map<string, Day[]>()
  for (const day of days) {
    const year = String(new Date(day.time).getUTCFullYear())
    const list = years.get(year)
    if (list) list.push(day)
    else years.set(year, [day])
  }
  const history: History = new Map([["all", summarize(days)]])
  for (const [year, list] of years) history.set(year, summarize(list))
  return history
}
