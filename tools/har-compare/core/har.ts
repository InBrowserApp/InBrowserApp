export type Request = Readonly<{
  method: string
  url: string
  duration: number | null
  transfer: number | null
  status: number | null
}>

type Pair = Readonly<{ before?: Request; after?: Request }>

export type RequestDiff = Readonly<{
  request: Request
  before?: Request
  after?: Request
  kind: "added" | "removed" | "changed" | "unchanged"
  duration: number | null
  transfer: number | null
}>

type RecordValue = Record<string, unknown>

function record(value: unknown): RecordValue | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as RecordValue)
    : undefined
}

function measurement(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : null
}

export function parseHar(text: string): Request[] {
  const value: unknown = JSON.parse(text.replace(/^\uFEFF/, ""))
  const log = record(record(value)?.log)
  const entries = log?.entries
  if (!Array.isArray(entries)) throw new Error("Missing HAR entries")

  const firefox = record(log?.creator)?.name === "Firefox"
  return entries.map((entry: unknown) => {
    const data = record(entry)
    const request = record(data?.request)
    const response = record(data?.response)
    if (
      typeof request?.method !== "string" ||
      !request.method ||
      typeof request.url !== "string" ||
      !request.url
    ) {
      throw new Error("Missing HAR request method or URL")
    }
    const headers = measurement(response?.headersSize)
    const body = measurement(response?.bodySize)
    // Firefox records transferred bytes, including headers, in bodySize.
    const fallbackTransfer = firefox
      ? body
      : headers === null || body === null
        ? null
        : headers + body
    return {
      method: request.method,
      url: request.url,
      duration: measurement(data?.time),
      transfer: measurement(response?._transferSize) ?? fallbackTransfer,
      status: measurement(response?.status),
    }
  })
}

function delta(before: number | null, after: number | null) {
  return before === null || after === null ? null : after - before
}

function summarize({ before, after }: Pair): RequestDiff {
  if (!before)
    return {
      request: after!,
      after,
      kind: "added",
      duration: null,
      transfer: null,
    }
  if (!after)
    return {
      request: before,
      before,
      kind: "removed",
      duration: null,
      transfer: null,
    }
  const changed =
    before.duration !== after.duration ||
    before.transfer !== after.transfer ||
    before.status !== after.status
  return {
    request: after,
    before,
    after,
    kind: changed ? "changed" : "unchanged",
    duration: delta(before.duration, after.duration),
    transfer: delta(before.transfer, after.transfer),
  }
}

export function compareHar(
  before: readonly Request[],
  after: readonly Request[]
) {
  const key = (request: Request) =>
    JSON.stringify([request.method, request.url])
  const indices = new Map<string, number[]>()
  for (const [index, request] of before.entries()) {
    const identity = key(request)
    const group = indices.get(identity)
    if (group) group.push(index)
    else indices.set(identity, [index])
  }
  // Pop the earliest occurrence without shifting large arrays of repeated requests.
  for (const group of indices.values()) group.reverse()
  const matches = new Map<number, Request>()
  const additions: RequestDiff[] = []
  for (const request of after) {
    const index = indices.get(key(request))?.pop()
    if (index === undefined) additions.push(summarize({ after: request }))
    else matches.set(index, request)
  }
  return before
    .map((request, index) =>
      summarize({ before: request, after: matches.get(index) })
    )
    .concat(additions)
}
