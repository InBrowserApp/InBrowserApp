import { openZipArchive } from "@workspace/archive/zip"

function bucket() {
  return {
    time: 0,
    plays: 0,
    months: Array<number>(12).fill(0),
    artists: new Map<string, number>(),
    tracks: new Map<string, number>(),
  }
}
type Bucket = ReturnType<typeof bucket>
function top(counts: Map<string, number>) {
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 10)
}
function report(data: Bucket) {
  return {
    time: data.time,
    plays: data.plays,
    months: data.months,
    artists: data.artists.size,
    tracks: data.tracks.size,
    topArtists: top(data.artists),
    topTracks: top(data.tracks).map(([key, time]) => {
      const [title, artist] = JSON.parse(key) as [string, string]
      return { title, artist, time }
    }),
  }
}
export type History = {
  periods: Map<string, ReturnType<typeof report>>
  skipped: number
}
export type Result = History | "invalid" | "empty" | "large"

function name(value: unknown) {
  if (typeof value === "string")
    return value.replace(/\s+/g, " ").trim().normalize()
  return undefined
}
function play(row: unknown) {
  if (!row || typeof row !== "object") return
  const r = row as Record<string, unknown>
  if (r.episode_name || r.audiobook_title || r.episodeName || r.audiobookTitle)
    return
  const extended = "ts" in r
  const stamp = extended ? r.ts : r.endTime
  const ms = extended ? r.ms_played : r.msPlayed
  if (
    typeof ms !== "number" ||
    !Number.isSafeInteger(ms) ||
    ms <= 0 ||
    typeof stamp !== "string"
  )
    return
  const iso = extended ? stamp : stamp.replace(" ", "T") + ":00Z"
  if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(iso)) return
  const date = new Date(iso)
  if (
    !Number.isFinite(date.getTime()) ||
    !date.toISOString().startsWith(iso.slice(0, 10))
  )
    return
  const artist = name(
    extended ? r.master_metadata_album_artist_name : r.artistName
  )
  const title = name(extended ? r.master_metadata_track_name : r.trackName)
  if (!artist || !title) return
  return {
    artist,
    track: JSON.stringify([title, artist]),
    ms,
    year: iso.slice(0, 4),
    month: date.getUTCMonth(),
  }
}

const historyFile =
  /(?:^|\/)(?:StreamingHistory(?:_music)?_?\d*|Streaming_History_Audio(?:_[\d_-]+)?|endsong_\d+)\.json$/i
export async function analyze(files: File[]): Promise<Result> {
  const zipped = files.length === 1 && /\.zip$/i.test(files[0]!.name)
  if (!zipped && !files.every((f) => /\.json$/i.test(f.name))) return "invalid"
  const zip = zipped ? await openZipArchive(files[0]!) : undefined
  try {
    const sources = []
    if (zip) {
      const paths = new Set<string>()
      for (const { path, kind, size } of zip.entries) {
        if (kind !== "file" || !historyFile.test(path)) continue
        if (paths.has(path)) return "invalid"
        paths.add(path)
        sources.push({ size, read: () => zip.readEntry(path) })
      }
    } else {
      for (const file of files)
        sources.push({ size: file.size, read: () => file })
    }
    const mib = 1024 * 1024
    if (
      sources.some((f) => f.size > 32 * mib) ||
      sources.reduce((n, f) => n + f.size, 0) > 512 * mib
    )
      return "large"
    const all = bucket()
    const years = new Map<string, Bucket>()
    let skipped = 0
    const decoder = new TextDecoder("utf-8", { fatal: true })
    for (const source of sources) {
      const blob = await source.read()
      const rows: unknown = JSON.parse(decoder.decode(await blob.arrayBuffer()))
      if (!Array.isArray(rows)) return "invalid"
      if (all.plays + skipped + rows.length > 500000) return "large"
      for (const row of rows) {
        const item = play(row)
        if (!item) {
          skipped++
          continue
        }
        const { year, month, ms, artist, track } = item
        if (!Number.isSafeInteger(all.time + ms)) return "invalid"
        if (!years.has(year)) years.set(year, bucket())
        for (const data of [all, years.get(year)!]) {
          data.time += ms
          data.plays++
          data.months[month] = data.months[month]! + ms
          data.artists.set(artist, (data.artists.get(artist) ?? 0) + ms)
          data.tracks.set(track, (data.tracks.get(track) ?? 0) + ms)
        }
      }
    }
    if (!all.plays) return "empty"
    const periods: History["periods"] = new Map()
    if (years.size > 1) periods.set("all", report(all))
    for (const [year, values] of [...years].sort(
      ([a], [b]) => Number(b) - Number(a)
    ))
      periods.set(year, report(values))
    return { periods, skipped }
  } finally {
    await zip?.dispose()
  }
}
