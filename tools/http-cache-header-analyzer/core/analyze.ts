const relevantHeaders = [
  "Cache-Control",
  "Age",
  "Date",
  "Expires",
  "ETag",
  "Last-Modified",
  "Vary",
] as const

type Freshness = {
  source: "max-age" | "s-maxage" | "Expires"
  seconds: number | null
}

type CachePolicy = {
  decision: "candidate" | "noStore" | "revalidate" | "varyAll"
  freshness: Freshness | undefined
}

function readHeaders(text: string) {
  const headers = new Map<string, string[]>()
  const statusLine =
    /^HTTP\/\d+(?:\.\d+)?[\t ]+\d{3}(?:[\t ][^\r\n]*)?(?:\r?\n|$)/im
  const block = text
    .trimStart()
    .split(statusLine)
    .at(-1)!
    .split(/(?:^|\r?\n)[\t ]*\r?\n/, 1)[0]
  for (const line of block.split(/\r?\n/)) {
    const match = /^([\w!#$%&'*+.^`|~-]+):[\t ]*(.*)$/.exec(line.trim())
    if (!match) continue
    const [, name, value] = match
    const key = name.toLowerCase()
    const values = headers.get(key)
    if (values) values.push(value)
    else headers.set(key, [value])
  }
  return headers
}

function readDirectives(lines: string[]) {
  const directives = new Map<string, string[]>()
  for (const line of lines) {
    // Commas inside a quoted field list or extension belong to that value.
    for (const item of line.matchAll(/(?:[^",]+|"(?:[^"\\]|\\.)*")+/g)) {
      const [name, ...parts] = item[0].trim().split("=")
      const key = name.trim().toLowerCase()
      const value = parts.join("=").trim()
      const values = directives.get(key)
      if (values) values.push(value)
      else directives.set(key, [value])
    }
  }
  return directives
}

function secondsFromDirective(values: string[]) {
  const value = values[0]
  const match = /^(?:"(\d+)"|(\d+))$/.exec(value)
  if (values.length !== 1 || !match) return null
  // RFC 9111 requires large delta-seconds values to be treated as at least 2^31.
  return Math.min(Number(match[1] ?? match[2]), 2 ** 31)
}

function expiresLifetime(
  expires: string[],
  date: string[] | undefined
): Freshness {
  const source = "Expires"
  if (expires.length !== 1) return { source, seconds: null }
  const end = expires[0] === "0" ? NaN : Date.parse(expires[0])
  if (!Number.isFinite(end)) return { source, seconds: 0 }

  const start = date?.length === 1 ? Date.parse(date[0]) : NaN
  return {
    source,
    seconds: Number.isFinite(start) ? Math.max(0, (end - start) / 1000) : null,
  }
}

export function analyzeHeaders(text: string) {
  const headers = readHeaders(text)
  if (!headers.size) return undefined

  const directives = readDirectives(headers.get("cache-control") ?? [])
  const privateResponse = directives.has("private")
  const decision = directives.has("no-store")
    ? "noStore"
    : headers
          .get("vary")
          ?.some((value) =>
            value.split(",").some((field) => field.trim() === "*")
          )
      ? "varyAll"
      : directives.has("no-cache")
        ? "revalidate"
        : "candidate"

  const expires = headers.get("expires")
  const fallback = expires && expiresLifetime(expires, headers.get("date"))
  const browserAge = directives.get("max-age")
  const sharedAge = directives.get("s-maxage")
  const browserFreshness: Freshness | undefined = browserAge
    ? { source: "max-age", seconds: secondsFromDirective(browserAge) }
    : fallback
  const browser: CachePolicy = { decision, freshness: browserFreshness }
  const shared: CachePolicy = {
    decision: privateResponse ? "noStore" : decision,
    freshness: sharedAge
      ? { source: "s-maxage", seconds: secondsFromDirective(sharedAge) }
      : browserFreshness,
  }
  const fields = relevantHeaders.flatMap((name) => {
    const values = headers.get(name.toLowerCase())
    return values ? [{ name, values }] : []
  })
  const invalid = [
    browserAge && browserFreshness?.seconds === null,
    sharedAge && shared.freshness?.seconds === null,
  ].some(Boolean)

  return { browser, shared, fields, privateResponse, invalid }
}
