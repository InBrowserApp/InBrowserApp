import { mergeCalendars, readMergeCalendar } from "@workspace/icalendar/merge"

export type MergeRequest = {
  revision: number
  files: { id: number; file: File }[]
}

export type MergeReply = {
  revision: number
  counts: Map<number, number | "unreadable">
  count: number
  duplicates: number
  conflict?: { zone: string; files: number[] }
  output?: Blob
}

async function read(file: File) {
  try {
    return readMergeCalendar(await file.text())
  } catch {
    return null
  }
}

let cache = new Map<number, ReturnType<typeof read>>()
let latestRevision = 0

self.onmessage = async ({ data }: MessageEvent<MergeRequest>) => {
  const { files, revision } = data
  latestRevision = revision
  const pending = files.map(({ id, file }) => ({
    id,
    sources: cache.get(id) ?? read(file),
  }))
  cache = new Map(pending.map(({ id, sources }) => [id, sources]))
  const ready = await Promise.all(
    pending.map(async ({ id, sources }) => ({ id, sources: await sources }))
  )
  if (revision !== latestRevision) return
  const counts = new Map(
    ready.map(
      ({ id, sources }) =>
        [
          id,
          sources
            ? sources.reduce((total, source) => total + source.items.length, 0)
            : "unreadable",
        ] as const
    )
  )
  const sources = ready.flatMap(({ id, sources }) =>
    (sources ?? []).map((source) => ({ id, source }))
  )
  const merged = mergeCalendars(sources.map(({ source }) => source))
  self.postMessage({
    revision,
    counts,
    count: merged.count,
    duplicates: merged.duplicates,
    conflict: merged.conflict && {
      zone: merged.conflict.zone,
      files: merged.conflict.sources.map((index) => sources[index]!.id),
    },
    output: merged.output
      ? new Blob([merged.output], { type: "text/calendar;charset=utf-8" })
      : undefined,
  } satisfies MergeReply)
}
