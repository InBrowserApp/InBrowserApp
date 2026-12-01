const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
]
const ZONES: Readonly<Record<string, number>> = {
  UT: 0,
  GMT: 0,
  EST: -300,
  EDT: -240,
  CST: -360,
  CDT: -300,
  MST: -420,
  MDT: -360,
  PST: -480,
  PDT: -420,
}
const CLAUSES = ["from", "by", "via", "with", "id", "for"]

export function messageHeaders(source: string) {
  return source.replace(/^\uFEFF/, "").split(/\r?\n\r?\n/, 1)[0]!
}

function withoutComments(value: string) {
  let result = ""
  let depth = 0
  let quoted = false
  let escaped = false
  for (const char of value) {
    if (escaped) {
      if (!depth) result += char
      escaped = false
    } else if (char === "\\" && (depth || quoted)) {
      if (!depth) result += char
      escaped = true
    } else if (char === '"' && !depth) {
      quoted = !quoted
      result += char
    } else if (char === "(" && !quoted) {
      if (!depth) result += " "
      depth++
    } else if (char === ")" && depth) {
      depth--
    } else if (!depth) {
      result += char
    }
  }
  return result
}

function offsetMinutes(zone: string) {
  const named = ZONES[zone.toUpperCase()]
  if (named !== undefined) return named
  const hours = Number(zone.slice(1, 3))
  const minutes = Number(zone.slice(3))
  if (hours > 23 || minutes > 59) return null
  const offset = hours * 60 + minutes
  return zone.startsWith("-") ? -offset : offset
}

function readDate(text: string) {
  const date =
    /^(?:(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s*)?(\d{1,2})\s+([a-z]{3})\s+(\d{2,4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\s+([+-]\d{4}|UT|GMT|[ECMP][SD]T)$/i.exec(
      text.trim()
    )
  if (!date) return null

  const [
    ,
    dayText,
    monthText,
    yearText,
    hourText,
    minuteText,
    secondText,
    zone,
  ] = date
  const day = Number(dayText)
  const month = MONTHS.indexOf(monthText!.toLowerCase())
  let year = Number(yearText)
  if (yearText!.length === 2) year += year < 50 ? 2000 : 1900
  if (yearText!.length === 3) year += 1900
  const hour = Number(hourText)
  const minute = Number(minuteText)
  const second = Number(secondText ?? 0)
  const offset = offsetMinutes(zone!)
  if (
    month < 0 ||
    year < 1900 ||
    hour > 23 ||
    minute > 59 ||
    second > 60 ||
    offset === null
  )
    return null

  const local = Date.UTC(year, month, day, hour, minute, Math.min(second, 59))
  if (new Date(local).getUTCDate() !== day) return null
  return local - offset * 60_000 + (second === 60 ? 1000 : 0)
}

function readHop(value: string) {
  const clean = withoutComments(value.replace(/\r?\n[ \t]+/g, " "))
  const separator = clean.lastIndexOf(";")
  const trace = separator < 0 ? clean : clean.slice(0, separator)
  const tokens = trace.match(/(?:[^\s"]+|"(?:[^"\\]|\\.)*")+/g) ?? []

  function clause(name: string) {
    const index = tokens.findIndex((token) => token.toLowerCase() === name)
    if (index < 0) return ""
    const value = tokens[index + 1]
    return value && !CLAUSES.includes(value.toLowerCase()) ? value : ""
  }

  return {
    from: clause("from"),
    by: clause("by"),
    via: clause("with"),
    at: separator < 0 ? null : readDate(clean.slice(separator + 1)),
  }
}

export function analyzeTrace(source: string) {
  const fields = [
    ...messageHeaders(source).matchAll(
      /^([!-9;-~]+):[ \t]*([^\r\n]*(?:\r?\n[ \t]+[^\r\n]*)*)/gm
    ),
  ]
  if (!fields.length) return undefined

  const received = fields.filter(
    (field) => field[1]!.toLowerCase() === "received"
  )
  const hops = received
    .reverse()
    .map((field) => ({ raw: field[0], ...readHop(field[2]!) }))
  const timed = hops.map((hop, index) => {
    const previous = hops[index - 1]?.at
    const delay =
      previous != null && hop.at !== null ? (hop.at - previous) / 1000 : null
    return { ...hop, delay }
  })
  const first = hops[0]?.at
  const last = hops.at(-1)?.at
  const elapsed =
    hops.length > 1 && first != null && last != null && last >= first
      ? (last - first) / 1000
      : null
  return { hops: timed, elapsed }
}
