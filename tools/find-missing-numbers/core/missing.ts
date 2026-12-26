export const entryLimit = 100_000
export const individualLimit = 50_000
export const previewLimit = 200

const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙０１２３４５６７８９"

function normalize(value: string) {
  return value.replace(/[٠-٩۰-۹०-९๐-๙０-９]/g, (digit) =>
    String(digits.indexOf(digit) % 10)
  )
}

const integer = /^\d{1,30}$/

export function parseList(source: string) {
  const numbers = new Set<bigint>()
  let entries = 0
  let width = 0
  let padded = false
  for (const [token] of source.matchAll(/[^\s,;،，、；]+/g)) {
    if (++entries > entryLimit) return { kind: "large" } as const
    if (token.length > 30) return { kind: "invalid", entries } as const
    const item = normalize(token)
    if (!integer.test(item)) return { kind: "invalid", entries } as const
    if (entries === 1) width = item.length
    if (item.length !== width) width = 0
    if (item.startsWith("0")) padded = true
    numbers.add(BigInt(item))
  }
  if (!entries) return { kind: "empty" } as const
  const values = [...numbers].sort((a, b) => (a < b ? -1 : 1))
  function format(value: bigint) {
    return value.toString().padStart(padded ? width : 0, "0")
  }
  return {
    kind: "ready",
    values,
    repeats: entries - values.length,
    min: format(values[0]!),
    max: format(values[values.length - 1]!),
    format,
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
  const { values, format } = list
  const late = low > values[0]!
  const early = high < values[values.length - 1]!
  if (late || early)
    return { kind: "outside", start: late, end: early } as const

  const count = high - low + 1n - BigInt(values.length)
  const forced = count > individualLimit
  const ranges = forced || grouped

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
  const preview = lines(previewLimit + 1)
  return {
    kind: "result",
    count,
    forced,
    ranges,
    preview: preview.slice(0, previewLimit).join("\n"),
    truncated: preview.length > previewLimit,
    copy: () => lines(Infinity).join("\n"),
  } as const
}
