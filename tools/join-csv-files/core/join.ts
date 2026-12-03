export type Table = { headers: string[]; rows: string[][] }
export type Status = "matched" | "firstOnly" | "secondOnly"
export type View = "all" | Status

export function makeTable(source: string[][]): Table {
  const firstPopulated = source.findIndex((row) =>
    row.some((cell) => cell.trim())
  )
  if (firstPopulated < 0) throw new Error("The CSV needs column headers")
  const header = source[firstPopulated]!
  const rows = source.slice(firstPopulated + 1)
  const width = rows.reduce(
    (max, row) => Math.max(max, row.length),
    header.length
  )
  return {
    headers: Array.from(
      { length: width },
      (_, column) => header[column]?.trim() || `#${column + 1}`
    ),
    rows,
  }
}

export function uniqueNames(headers: string[]) {
  const used = new Set<string>()
  const reserved = new Set(headers)
  return headers.map((header) => {
    let name = header
    if (used.has(name)) {
      let suffix = 2
      do {
        name = `${header} (${suffix++})`
      } while (reserved.has(name) || used.has(name))
    }
    used.add(name)
    return name
  })
}

export function chooseColumns(
  first: Table,
  second: Table,
  firstKey?: number,
  secondKey?: number
): [number, number] {
  const normalize = (table: Table) =>
    table.headers.map((name) => name.toLowerCase().replace(/[\s_-]/g, ""))
  const left = normalize(first)
  const right = normalize(second)
  function unique(names: string[], name: string | undefined) {
    if (name === undefined) return -1
    const index = names.indexOf(name)
    return index === names.lastIndexOf(name) ? index : -1
  }
  if (firstKey !== undefined)
    return [firstKey, secondKey ?? unique(right, left[firstKey])]
  if (secondKey !== undefined)
    return [unique(left, right[secondKey]), secondKey]
  for (const name of [
    "sku",
    "productcode",
    "productid",
    "orderid",
    "ordernumber",
    "ordercode",
    "customerid",
    "id",
  ]) {
    const first = unique(left, name)
    const second = unique(right, name)
    if (first >= 0 && second >= 0) return [first, second]
  }
  return [-1, -1]
}

type Group = {
  status: Status
  first?: string[]
  matches: readonly (string[] | undefined)[]
}

export function joinTables(
  first: Table,
  second: Table,
  firstKey: number,
  secondKey: number,
  statusHeader: string
) {
  const rightByKey = new Map<string, string[][]>()
  for (const row of second.rows) {
    const value = row[secondKey]
    if (!value?.trim()) continue
    const bucket = rightByKey.get(value)
    if (bucket) bucket.push(row)
    else rightByKey.set(value, [row])
  }

  const matchedKeys = new Set<string>()
  const groups: Group[] = []
  const noMatch = [undefined]
  const counts = { all: 0, matched: 0, firstOnly: 0, secondOnly: 0 }
  for (const row of first.rows) {
    const value = row[firstKey] ?? ""
    const matches = rightByKey.get(value)
    if (matches) {
      counts.matched += matches.length
      matchedKeys.add(value)
      groups.push({ status: "matched", first: row, matches })
    } else {
      counts.firstOnly++
      groups.push({ status: "firstOnly", first: row, matches: noMatch })
    }
  }

  for (const row of second.rows) {
    if (matchedKeys.has(row[secondKey] ?? "")) continue
    counts.secondOnly++
    groups.push({ status: "secondOnly", matches: [row] })
  }
  counts.all = counts.matched + counts.firstOnly + counts.secondOnly

  const leftColumns = first.headers
    .map((_, index) => index)
    .filter((index) => index !== firstKey)
  const rightColumns = second.headers
    .map((_, index) => index)
    .filter((index) => index !== secondKey)
  const headers = uniqueNames([
    statusHeader,
    first.headers[firstKey]!,
    ...leftColumns.map((index) => first.headers[index]!),
    ...rightColumns.map((index) => second.headers[index]!),
  ])
  function values(left: string[] | undefined, right?: string[]) {
    return [
      left?.[firstKey] ?? right?.[secondKey] ?? "",
      ...leftColumns.map((index) => left?.[index] ?? ""),
      ...rightColumns.map((index) => right?.[index] ?? ""),
    ]
  }

  function* rows(view: View) {
    for (const { status, first: left, matches } of groups) {
      if (view !== "all" && view !== status) continue
      for (const right of matches) yield { status, cells: values(left, right) }
    }
  }

  return { counts, headers, rows }
}
