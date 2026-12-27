import Papa from "papaparse"

const columns = [
  "Exclusive Shelf",
  "Date Read",
  "Number of Pages",
  "My Rating",
  "Author",
]

function bucket() {
  return {
    books: 0,
    pages: 0n,
    withPages: 0,
    rated: 0,
    stars: 0,
    authors: new Map<string, number>(),
    months: Array<number>(12).fill(0),
  }
}
function summarize({ authors, ...stats }: ReturnType<typeof bucket>) {
  return {
    ...stats,
    authors: [...authors].sort((a, b) => b[1] - a[1]).slice(0, 5),
  }
}
type Summary = ReturnType<typeof summarize>
export type Library = Map<string, Summary>
export type Result = Library | "empty" | "invalid" | "limit"

function completion(date: string) {
  const match = /^([1-9]\d{3})([/-])(\d{1,2})\2(\d{1,2})$/.exec(date)
  if (!match) return
  const year = match[1]!,
    month = match[3]!,
    day = match[4]!
  const stamp = new Date(Date.UTC(+year, +month - 1, +day))
  if (stamp.getUTCMonth() === +month - 1 && stamp.getUTCDate() === +day)
    return { year, month: +month - 1 }
  return undefined
}

export function parse(source: string): Result {
  const all = bucket()
  const groups = new Map<string, ReturnType<typeof bucket>>()
  const indices = new Map<string, number>()
  let width = 0
  let rows = 0
  let error: "limit" | "invalid" | undefined
  Papa.parse<string[]>(source, {
    delimiter: ",",
    skipEmptyLines: true,
    step({ data, errors }, parser) {
      if (errors.length || (width && data.length !== width)) {
        error = "invalid"
        return parser.abort()
      }
      if (!width) {
        width = data.length
        const headers = data.map((v) => v.trim())
        for (const key of columns) {
          const i = headers.indexOf(key)
          if (i < 0 || headers.lastIndexOf(key) !== i) {
            error = "invalid"
            return parser.abort()
          }
          indices.set(key, i)
        }
        return
      }
      if (++rows > 100000) {
        error = "limit"
        return parser.abort()
      }
      const get = (key: string) => data[indices.get(key)!]!.trim()
      if (get("Exclusive Shelf") !== "read") return
      const count = get("Number of Pages")
      const rating = get("My Rating")
      const author = get("Author")
      const finished = completion(get("Date Read"))
      const key = finished?.year ?? "undated"
      const group = groups.get(key) ?? bucket()
      groups.set(key, group)
      if (finished) group.months[finished.month]!++
      const pages =
        /^\d+$/.test(count) && +count > 0 && Number.isSafeInteger(+count)
          ? BigInt(+count)
          : 0n
      const stars = /^[1-5]$/.test(rating) ? +rating : 0
      for (const stats of [all, group]) {
        stats.books++
        if (pages) {
          stats.pages += pages
          stats.withPages++
        }
        if (stars) {
          stats.stars += stars
          stats.rated++
        }
        if (author)
          stats.authors.set(author, (stats.authors.get(author) ?? 0) + 1)
      }
    },
  })
  if (error) return error
  if (!width) return "invalid"
  if (!all.books) return "empty"
  const library: Library = new Map([["all", summarize(all)]])
  for (const key of [...groups.keys()].sort(
    (a, b) => (Number(b) || 0) - (Number(a) || 0)
  )) {
    library.set(key, summarize(groups.get(key)!))
  }
  return library
}
