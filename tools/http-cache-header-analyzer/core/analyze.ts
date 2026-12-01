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

type Fields = Map<string, [string, ...string[]]>

function addValue(fields: Fields, key: string, value: string) {
  const values = fields.get(key)
  if (values) values.push(value)
  else fields.set(key, [value])
}

function readHeaders(text: string) {
  const headers: Fields = new Map()
  const statusLine =
    /^HTTP\/\d+(?:\.\d+)?[\t ]+\d{3}(?:[\t ][^\r\n]*)?(?:\r?\n|$)/im
  const lastResponse = text.trimStart().split(statusLine).at(-1)!
  const block = lastResponse.split(/(?:^|\r?\n)[\t ]*\r?\n/, 1)[0]!
  for (const line of block.split(/\r?\n/)) {
    const match = /^([\w!#$%&'*+.^`|~-]+):[\t ]*(.*)$/.exec(line.trim())
    if (match) addValue(headers, match[1]!.toLowerCase(), match[2]!)
  }
  return headers
}

function readDirectives(lines: string[]) {
  const directives: Fields = new Map()
  for (const line of lines) {
    // Commas inside a quoted field list or extension belong to that value.
    for (const item of line.matchAll(
      /(?:[^",]+|"(?:[^"\\]|\\.)*(?:"|\\?$))+/g
    )) {
      const [name, ...parts] = item[0].split("=")
      addValue(directives, name!.trim().toLowerCase(), parts.join("=").trim())
    }
  }
  return directives
}

function directiveLifetime(
  directives: Fields,
  source: "max-age" | "s-maxage"
): Freshness | undefined {
  const values = directives.get(source)
  if (!values) return undefined
  const match = /^(?:"(\d+)"|(\d+))$/.exec(values[0])
  // RFC 9111 permits treating overflowing delta-seconds as 2^31.
  const seconds =
    values.length === 1 && match
      ? Math.min(Number(match[1] ?? match[2]), 2 ** 31)
      : null
  return { source, seconds }
}

function parseHttpDate(value: string) {
  const imf =
    /^[A-Z][a-z]{2}, (\d{2}) [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/i.exec(
      value
    )
  const rfc850 =
    /^[A-Z][a-z]+, (\d{2})-([A-Z][a-z]{2})-(\d{2}) (\d{2}:\d{2}:\d{2}) GMT$/i.exec(
      value
    )
  const asctime =
    /^[A-Z][a-z]{2} [A-Z][a-z]{2} ( \d|\d{2}) \d{2}:\d{2}:\d{2} \d{4}$/i.exec(
      value
    )
  const match = imf ?? rfc850 ?? asctime
  if (!match) return NaN

  let source = value
  if (asctime) source = `${value} GMT`
  if (rfc850) {
    const limit = new Date().getUTCFullYear() + 50
    const year = limit - ((limit - Number(rfc850[3])) % 100)
    source = `${rfc850[1]} ${rfc850[2]} ${year} ${rfc850[4]} GMT`
  }
  const date = new Date(source)
  // Date parsing can roll a day like February 30 into the next month.
  return date.getUTCDate() === Number(match[1]) ? date.getTime() : NaN
}

function expiresLifetime(headers: Fields): Freshness | undefined {
  const expires = headers.get("expires")
  if (!expires) return undefined
  const source = "Expires"
  if (expires.length !== 1) return { source, seconds: null }
  const end = parseHttpDate(expires[0])
  if (!Number.isFinite(end)) return { source, seconds: 0 }

  const date = headers.get("date")
  const start = date?.length === 1 ? parseHttpDate(date[0]) : NaN
  return {
    source,
    seconds: Number.isFinite(start) ? Math.max(0, (end - start) / 1000) : null,
  }
}

function cacheDecision(
  directives: Fields,
  vary: string[] = []
): CachePolicy["decision"] {
  if (directives.has("no-store")) return "noStore"
  if (
    vary.some((value) => value.split(",").some((field) => field.trim() === "*"))
  ) {
    return "varyAll"
  }
  return directives.has("no-cache") ? "revalidate" : "candidate"
}

export function analyzeHeaders(text: string) {
  const headers = readHeaders(text)
  if (!headers.size) return undefined

  const directives = readDirectives(headers.get("cache-control") ?? [])
  const privateResponse = directives.has("private")
  const decision = cacheDecision(directives, headers.get("vary"))
  const maxAge = directiveLifetime(directives, "max-age")
  const sharedMaxAge = directiveLifetime(directives, "s-maxage")
  const browser: CachePolicy = {
    decision,
    freshness: maxAge ?? expiresLifetime(headers),
  }
  const shared: CachePolicy = {
    decision: privateResponse ? "noStore" : decision,
    freshness: sharedMaxAge ?? browser.freshness,
  }
  const fields = relevantHeaders.flatMap((name) => {
    const values = headers.get(name.toLowerCase())
    return values ? [{ name, values }] : []
  })
  const invalid = maxAge?.seconds === null || sharedMaxAge?.seconds === null

  return { browser, shared, fields, privateResponse, invalid }
}
