export const defaults = {
  kind: "text" as "text" | "integer",
  operator: "IN" as "IN" | "NOT IN",
  trim: true,
  unique: true,
  multiline: false,
}
export type Options = typeof defaults

export function readLines(input: string) {
  if (input.length > 100000) return null
  const rows = input.split(/\r\n?|\n/, 1002)
  if (rows.at(-1) === "") rows.pop()
  return rows.length > 1000 ? null : rows
}

export function clause(input: string, options: Options) {
  const rows = readLines(input)
  if (!rows) return { error: "limit" } as const
  const values: string[] = []
  const seen = new Set<string>()
  for (const [index, line] of rows.entries()) {
    if (!line.trim()) continue
    if (line.includes("\0")) return { error: "nul", line: index + 1 } as const
    const raw = options.trim ? line.trim() : line
    let value: string
    if (options.kind === "integer") {
      if (!/^[+-]?[0-9]+$/.test(raw))
        return { error: "invalid", line: index + 1 } as const
      // Normalize the sign and leading zeroes without rounding long IDs through Number.
      const digits = raw.replace(/^[+-]?0*/, "") || "0"
      value = raw.startsWith("-") && digits !== "0" ? "-" + digits : digits
    } else {
      value = "'" + raw.replaceAll("'", "''") + "'"
    }
    if (options.unique) {
      if (seen.has(value)) continue
      seen.add(value)
    }
    values.push(value)
  }
  const list = options.multiline
    ? "\n  " + values.join(",\n  ") + "\n"
    : values.join(", ")
  return {
    count: values.length,
    sql: values.length ? options.operator + " (" + list + ")" : "",
  }
}
