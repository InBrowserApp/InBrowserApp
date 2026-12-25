export const fields = ["title", "reason", "issuer"] as const
export type Details = Record<(typeof fields)[number], string>
export const serif = "Georgia, 'Times New Roman', serif"
export const sans = "Arial, sans-serif"

export const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u

export function prepare(names: string, details: Details) {
  if (names.length > 20000) return { error: "limit" } as const
  const ctx = document.createElement("canvas").getContext("2d")!
  function fit(text: string, font: string, max: number) {
    ctx.font = "100px " + font
    // Leave breathing room inside the frame and allow for print font rounding.
    return Math.min(max, 92000 / ctx.measureText(text).width)
  }
  const sizes = {
    title: fit(details.title, serif, 68),
    reason: fit(details.reason, sans, 34),
    issuer: fit(details.issuer, sans, 28),
  }
  if (!visible.test(details.title))
    return { error: "required", field: "title" } as const
  for (const field of fields) {
    if (sizes[field] < (field === "title" ? 38 : 22))
      return { error: "shorten", field } as const
  }
  const recipients: { name: string; size: number }[] = []
  for (const [i, row] of names.split(/\r\n?|\n/).entries()) {
    if (!visible.test(row)) continue
    if (recipients.length === 100) return { error: "limit" } as const
    const line = i + 1
    const raw = row.trim()
    if (
      row.includes("\t") ||
      (raw.startsWith('"') && !/^"(?:[^"]|"")*"$/.test(raw))
    )
      return { error: "invalid", line } as const
    const name = raw.startsWith('"')
      ? raw.slice(1, -1).replaceAll('""', '"').trim()
      : raw
    if (!visible.test(name)) return { error: "invalid", line } as const
    const size = fit(name, serif, 88)
    if (size < 34) return { error: "long", line } as const
    recipients.push({ name, size })
  }
  return { sizes, recipients }
}
