import { serializeCsvRow } from "@workspace/record-csv/table"

export function profile(records: string[][], header: boolean) {
  const start = header ? 1 : 0
  const rows = records.length - start
  const columns = records[0]!.map((label, i) => {
    const counts = new Map<string, number>()
    let blanks = 0
    for (let r = start; r < records.length; r++) {
      const value = records[r]![i]!
      if (value === "") blanks++
      else counts.set(value, (counts.get(value) ?? 0) + 1)
    }
    const ranked = [...counts].sort((a, b) => b[1] - a[1])
    return {
      label: header ? label : "",
      blanks,
      distinct: counts.size,
      once: ranked.filter(([, n]) => n === 1).length,
      top: ranked.slice(0, 5),
    }
  })
  return { rows, columns }
}

export function report(data: ReturnType<typeof profile>, headings: string[]) {
  const table = [
    headings,
    ...data.columns.map(({ label, blanks, distinct, once }, i) => {
      // Keep headers on one line even when pasted into a spreadsheet.
      const name = label.replace(/[\t\r\n]/g, " ")
      // Some spreadsheets open comma CSVs with the system's semicolon separator.
      const safe = name.replace(
        /(^|;)(?=[\p{Default_Ignorable_Code_Point}\s]*[=+@\-＝＋＠－])/gu,
        "$1'"
      )
      return [
        String(i + 1),
        safe,
        String(data.rows),
        String(blanks),
        String(distinct),
        String(once),
      ]
    }),
  ]
  return table.map((row) => serializeCsvRow(row, ",")).join("\r\n") + "\r\n"
}
