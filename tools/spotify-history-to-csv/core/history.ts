import { openZipArchive } from "@workspace/archive/zip"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Result =
  | { error: "large" | "error" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value : ""
}

function mediaUri(value: unknown, kind: "chapter" | "episode" | "track") {
  const uri = text(value)
  return uri.match(/^spotify:(\w+):[a-zA-Z0-9]+$/)?.[1] === kind ? uri : ""
}

function play(value: unknown) {
  if (!value || typeof value !== "object") return
  const r = value as Record<string, unknown>
  const extended = "ts" in r
  const ms = extended ? r.ms_played : r.msPlayed
  if (typeof ms !== "number" || !Number.isSafeInteger(ms) || ms < 0) return
  const iso = extended ? text(r.ts) : text(r.endTime).replace(" ", "T") + ":00Z"
  if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(iso)) return
  const date = new Date(iso)
  if (
    !Number.isFinite(date.getTime()) ||
    !date.toISOString().startsWith(iso.slice(0, 10))
  )
    return

  const duration = String(ms)
  const chapter = text(r.audiobook_chapter_title)
  const book = text(r.audiobook_title)
  const chapterUri = mediaUri(r.audiobook_chapter_uri, "chapter")
  if (chapter || book || chapterUri)
    return [iso, "chapter", chapter, "", book, duration, chapterUri] as const

  const episode = text(r.episodeName) || text(r.episode_name)
  const show = text(r.podcastName) || text(r.episode_show_name)
  const episodeUri = mediaUri(r.spotify_episode_uri, "episode")
  if (episode || show || episodeUri)
    return [iso, "episode", episode, show, "", duration, episodeUri] as const

  const title = text(r.trackName) || text(r.master_metadata_track_name)
  const artist = text(r.artistName) || text(r.master_metadata_album_artist_name)
  const album = text(r.master_metadata_album_album_name)
  const uri = mediaUri(r.spotify_track_uri, "track")
  const type = title || artist || album || uri ? "track" : "unknown"
  return [iso, type, title, artist, album, duration, uri] as const
}

const formula = /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u

function previewCell(source: string) {
  const value = guardCsvDelimiters(source)
  const display = formula.test(value) ? "'" + value : value
  return display.length > 512
    ? display.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : display
}

const historyFile =
  /(?:^|\/)(?:StreamingHistory(?:_music|_podcast)?_?\d*|Streaming_History_Audio(?:_[\d_-]+)?|endsong_\d+)\.json$/i
export async function convert(files: File[]): Promise<Result> {
  const zipped = files.length === 1 && /\.zip$/i.test(files[0]!.name)
  if (!zipped && !files.every((f) => /\.json$/i.test(f.name)))
    return { error: "error" }
  const mib = 1024 * 1024
  if (zipped && files[0]!.size > 512 * mib) return { error: "large" }
  const zip = zipped
    ? await openZipArchive(files[0]!, "archive", { checkCrc32: true })
    : undefined
  try {
    const sources = []
    if (zip) {
      const seen = new Set<string>()
      for (const { path, kind, size } of zip.entries) {
        if (kind !== "file" || !historyFile.test(path)) continue
        if (seen.has(path)) return { error: "error" }
        seen.add(path)
        sources.push({ size, read: () => zip.readEntry(path) })
      }
    } else {
      for (const f of files) {
        // Video events have the same fields as audio episodes.
        if (/^Streaming_?History_Video(?:_[\d_-]+)?\.json$/i.test(f.name))
          continue
        sources.push({ size: f.size, read: () => f })
      }
    }
    if (
      sources.some((f) => f.size > 32 * mib) ||
      sources.reduce((n, f) => n + f.size, 0) > 512 * mib
    )
      return { error: "large" }
    const chunks: BlobPart[] = ["\uFEFF"]
    const preview: string[][] = []
    const batch = [
      [
        "end_time_utc",
        "type",
        "title",
        "artist_or_show",
        "album",
        "ms_played",
        "spotify_uri",
      ],
    ]
    function flush() {
      // Only the first batch starts with column names. Later batches start with a play.
      const [first, ...rest] = batch
      chunks.push(new Blob([writeCsv(first!, rest, formula)]))
      batch.length = 0
    }
    let total = 0,
      skipped = 0
    const decoder = new TextDecoder("utf-8", { fatal: true })
    for (const source of sources) {
      const file = await source.read()
      const rows: unknown = JSON.parse(decoder.decode(await file.arrayBuffer()))
      if (!Array.isArray(rows)) return { error: "error" }
      if (total + skipped + rows.length > 500000) return { error: "large" }
      for (const value of rows) {
        const row = play(value)
        if (!row) {
          skipped++
          continue
        }
        if (total < 10)
          preview.push([row[0], row[2], row[3], row[5]].map(previewCell))
        total++
        batch.push(row.map(guardCsvDelimiters))
        if (batch.length === 1000) flush()
      }
    }
    if (!total) return { error: "empty", skipped }
    if (batch.length) flush()
    return {
      total,
      skipped,
      preview,
      file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
    }
  } finally {
    await zip?.dispose()
  }
}
