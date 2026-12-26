export const entryLimit = 100_000
export const individualLimit = 50_000
export const previewLimit = 200

const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙０１２３４５６７８９"

function normalize(value: string) {
  if (value.length > 30) return value
  return value.replace(/[٠-٩۰-۹०-९๐-๙０-９]/g, (digit) =>
    String(digits.indexOf(digit) % 10)
  )
}

const integer = /^\d{1,30}$/

export function parseList(source: string) {
  const numbers = new Set<bigint>()
  let entries = 0
  let width = 0
  for (const [token] of source.matchAll(/[^\s,;،؛，、；]+/g)) {
    if (++entries > entryLimit) return { kind: "large" } as const
    const item = normalize(token)
    if (!integer.test(item)) return { kind: "invalid", entries } as const
    if (entries === 1) width = item.length
    if (item.length !== width) width = 0
    numbers.add(BigInt(item))
  }
  if (!entries) return { kind: "empty" } as const
  const values = [...numbers].sort((a, b) => (a < b ? -1 : 1))
  return {
    kind: "ready",
    values,
    repeats: entries - values.length,
    min: values[0]!.toString().padStart(width, "0"),
    max: values[values.length - 1]!.toString().padStart(width, "0"),
    width,
  } as const
}

type List = Extract<ReturnType<typeof parseList>, { kind: "ready" }>

export function findMissing(
  list: List,
  start: string,
  end: string,
  grouped: boolean
) {
  const first = normalize(start.trim()) || list.min
  const last = normalize(end.trim()) || list.max
  const validFirst = integer.test(first)
  const validLast = integer.test(last)
  if (!validFirst || !validLast)
    return { kind: "bounds", start: !validFirst, end: !validLast } as const
  const low = BigInt(first)
  const high = BigInt(last)
  const { values } = list
  const late = low > values[0]!
  const early = high < values[values.length - 1]!
  if (late || early)
    return { kind: "outside", start: late, end: early } as const

  const count = high - low + 1n - BigInt(values.length)
  const forced = count > individualLimit
  const ranges = forced || grouped

  // A matching start such as 0999 can reveal padding just before a list starting at 1000.
  const width =
    list.min.startsWith("0") || first.length === list.width ? list.width : 0
  const format = (value: bigint) => value.toString().padStart(width, "0")

  // Include the gap after the last observed ID without iterating over the span.
  function lines(limit: number) {
    const result: string[] = []
    let next = low
    for (let i = 0; i <= values.length; i++) {
      const stop = values[i] ?? high + 1n
      if (next < stop) {
        if (ranges && next + 1n < stop) {
          result.push(format(next) + "–" + format(stop - 1n))
        } else {
          for (let n = next; n < stop && result.length < limit; n++)
            result.push(format(n))
        }
        if (result.length >= limit) break
      }
      next = stop + 1n
    }
    return result
  }
  const head = lines(previewLimit + 1)
  const truncated = head.length > previewLimit
  const preview = head.slice(0, previewLimit).join("\n")
  return {
    kind: "result",
    count,
    forced,
    ranges,
    preview,
    truncated,
    copy: () => (truncated ? lines(Infinity).join("\n") : preview),
  } as const
}
