import { pageSize, parameterLimit } from "./types"
import type { Category, Event, Source } from "./types"

type Fields = Record<string, unknown>
type StoredEvent = Omit<Event, "parameters" | "truncated"> & { params: unknown }
type Stream = { source: Source; events: StoredEvent[]; targetRank: number }
type Log = { sources: Source[]; streams: Map<string, Stream>; count: number }

function record(value: unknown): Fields | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Fields)
    : undefined
}

function finite(value: unknown) {
  const number =
    typeof value === "number" || (typeof value === "string" && value.trim())
      ? Number(value)
      : NaN
  return Number.isFinite(number) ? number : null
}

function text(value: unknown) {
  return typeof value === "string" && value ? value : null
}

function dictionary(value: unknown) {
  const result = new Map<number, string>()
  for (const [name, code] of Object.entries(record(value) ?? {})) {
    const number = finite(code)
    if (number !== null) result.set(number, name)
  }
  return result
}

function lookup(value: unknown, map: Map<number, string>) {
  const code = finite(value)
  return code === null ? (text(value) ?? "?") : (map.get(code) ?? `#${code}`)
}

function sourceId(value: unknown) {
  const id = finite(value)
  return id !== null && Number.isSafeInteger(id) ? String(id) : null
}

function groups(categories: Category[], type: string) {
  let category: Category | undefined
  if (/^(URL_REQUEST|HTTP_TRANSACTION|REQUEST_ALIVE)/.test(type))
    category = "request"
  else if (/^(HOST_RESOLVER|DNS|MDNS)/.test(type)) category = "dns"
  else if (
    /^(TCP_CONNECT|SSL_CONNECT|UDP_CONNECT|CONNECT_JOB|SOCKET|UDP_SOCKET|UDP_CLIENT_SOCKET|QUIC_SESSION|HTTP2_SESSION|PROXY_CONNECT|TRANSPORT_CONNECT|HTTP_STREAM_JOB)/.test(
      type
    )
  )
    category = "connection"
  if (category && !categories.includes(category)) categories.push(category)
}

function target(params: Fields | undefined) {
  const url = text(params?.url)
  if (url) return { value: url, rank: 3 }
  const host =
    text(params?.host) ??
    text(params?.hostname) ??
    text(params?.host_and_port) ??
    text(params?.destination) ??
    text(params?.group_id)?.split(/\s/, 1)[0]
  if (host) return { value: host, rank: 2 }
  const addresses: unknown = params?.address_list
  const address =
    text(params?.address) ??
    text(params?.endpoint) ??
    (Array.isArray(addresses) ? text(addresses[0]) : null)
  return address ? { value: address, rank: 1 } : undefined
}

function failure(
  event: string,
  params: Fields | undefined,
  errors: Map<number, string>
) {
  const code =
    finite(params?.net_error) ??
    finite(record(params?.resolve_error_info)?.error)
  if (event === "HTTP_CACHE_OPEN_ENTRY" && code === -2) return null
  if (code !== null && code < -1) {
    const label = errors.get(code)
    return label ? `${label} (${code})` : String(code)
  }
  const header = Array.isArray(params?.headers)
    ? text(params.headers[0])
    : text(params?.headers)
  const status = header?.match(/^HTTP\/\S+\s+([45]\d\d)\b/)?.[1]
  const number = finite(params?.status_code)
  if (
    status ||
    (number !== null &&
      Number.isInteger(number) &&
      number >= 400 &&
      number < 600)
  ) {
    return `HTTP ${status ?? number}`
  }
  return null
}

function relatedKey(params: Fields | undefined, types: Map<number, string>) {
  const dependency = record(params?.source_dependency)
  const id = sourceId(dependency?.id)
  if (id === null) return null
  return dependency?.type === undefined
    ? id
    : `${id}:${lookup(dependency.type, types)}`
}

export function readNetLog(input: unknown): Log {
  const data = record(input)
  const constants = record(data?.constants)
  if (
    !constants ||
    !record(constants.logEventTypes) ||
    !Array.isArray(data?.events)
  )
    throw new Error("Invalid NetLog")

  const types = dictionary(constants.logSourceType)
  const events = dictionary(constants.logEventTypes)
  const phases = dictionary(constants.logEventPhase)
  const errors = dictionary(constants.netError)
  const streams = new Map<string, Stream>()
  let first: number | null = null
  let count = 0

  for (const entry of data.events) {
    const row = record(entry)
    const rawSource = record(row?.source)
    const id = sourceId(rawSource?.id)
    if (!row || id === null) continue
    const type = lookup(rawSource?.type, types)
    const key = `${id}:${type}`
    const eventName = lookup(row.type, events)
    const params = record(row.params)
    const issue = failure(eventName, params, errors)
    const destination = target(params)
    let stream = streams.get(key)
    if (!stream) {
      const source = {
        key,
        id,
        type,
        categories: [],
        target: null,
        count: 0,
        targets: [],
        failures: [],
      } satisfies Source
      stream = { source, events: [], targetRank: 0 }
      streams.set(key, stream)
      groups(source.categories, type)
    }
    const source = stream.source
    groups(source.categories, eventName)
    if (destination) {
      const value = destination.value.slice(0, 2048)
      if (!source.targets.includes(value)) source.targets.push(value)
      if (destination.rank > stream.targetRank) {
        source.target = value
        stream.targetRank = destination.rank
      }
    }
    if (issue && !source.failures.some(({ label }) => label === issue)) {
      source.failures.push({ label: issue, index: stream.events.length })
    }
    source.count++
    count++

    const time = finite(row.time)
    first ??= time
    const phase = lookup(row.phase, phases)
    stream.events.push({
      type: eventName,
      time: time === null || first === null ? null : time - first,
      phase:
        phase === "PHASE_BEGIN" || phase === "BEGIN"
          ? "begin"
          : phase === "PHASE_END" || phase === "END"
            ? "end"
            : null,
      failure: issue,
      related: relatedKey(params, types),
      params: row.params,
    })
  }
  if (data.events.length && !count)
    throw new Error("NetLog events have no sources")
  const sources = [...streams.values()].map(({ source }) => {
    if (!source.categories.length) source.categories.push("other")
    return source
  })
  return { streams, sources, count }
}

export function sourceEvents(log: Log, key: string, page: number): Event[] {
  const start = page * pageSize
  return (
    log.streams
      .get(key)
      ?.events.slice(start, start + pageSize)
      .map(({ params, related, ...event }) => {
        const parameters =
          params === undefined ? null : JSON.stringify(params, null, 2)
        const truncated =
          parameters !== null && parameters.length > parameterLimit
        const resolved =
          related &&
          (log.streams.has(related)
            ? related
            : log.sources.find((source) => source.id === related)?.key)
        return {
          ...event,
          parameters: parameters?.slice(0, parameterLimit) ?? null,
          truncated,
          related: resolved ?? null,
        }
      }) ?? []
  )
}
