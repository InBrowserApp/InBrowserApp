const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u
// Accept escaped spreadsheet quotes but never turn part of a multiline cell into a guest.
function cell(raw: string) {
  const text = raw.trim()
  if (!text.startsWith('"')) return visible.test(text) ? text : ""
  if (!/^"(?:[^"]|"")*"$/.test(text)) return null
  const value = text.slice(1, -1).replaceAll('""', '"').trim()
  return visible.test(value) ? value : ""
}

type Tag = {
  name: string
  organization: string
  role: string
  nameSize: number
  organizationSize: number
  roleSize: number
}

export function readTags(text: string, event: string) {
  if (text.length > 50000) return { error: "limit", line: 0 } as const
  const tags: Tag[] = []
  const ctx = document.createElement("canvas").getContext("2d")!
  // Reserve both side margins and room for font rounding at print resolution.
  function size(value: string, max: number, bold = true) {
    if (!value) return max
    ctx.font = (bold ? "bold " : "") + "100px Arial, sans-serif"
    return Math.min(max, 8200 / ctx.measureText(value).width)
  }
  const eventSize = size(event, 5)
  if (eventSize < 3.6) return { error: "eventLong", line: 0 } as const
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!visible.test(row)) continue
    if (tags.length === 240) return { error: "limit", line: 0 } as const
    const [name, organization = "", role = "", extra] = row
      .split(/[|\t]/, 4)
      .map(cell)
    if (!name || organization === null || role === null || extra !== undefined)
      return { error: "invalid", line: i + 1 } as const
    const nameSize = size(name, 10)
    const organizationSize = size(organization, 5, false)
    const roleSize = size(role, 5)
    if (nameSize < 4.5 || organizationSize < 3.6 || roleSize < 3.6)
      return { error: "long", line: i + 1 } as const
    tags.push({
      name,
      organization,
      role,
      nameSize,
      organizationSize,
      roleSize,
    })
  }
  return { tags, eventSize }
}
