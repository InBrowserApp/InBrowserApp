import { openZipArchive } from "@workspace/archive/zip"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Result =
  | { error: "large" | "error" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

function text(value: unknown) {
  return typeof value === "string" ? value : ""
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

  const episodeUri = text(r.spotify_episode_uri).match(
    /^spotify:episode:[a-zA-Z0-9]+$/
  )?.[0]
  const chapterUri = text(r.audiobook_chapter_uri).match(
    /^spotify:chapter:[a-zA-Z0-9]+$/
  )?.[0]
  const trackUri = text(r.spotify_track_uri).match(
    /^spotify:track:[a-zA-Z0-9]+$/
  )?.[0]
  const episode =
    r.episodeName ||
    r.podcastName ||
    r.episode_name ||
    r.episode_show_name ||
    episodeUri
  const book = r.audiobook_title || r.audiobook_chapter_title || chapterUri
  const title = book
    ? r.audiobook_chapter_title
    : episode
      ? (r.episodeName ?? r.episode_name)
      : (r.trackName ?? r.master_metadata_track_name)
  const creator = episode
    ? (r.podcastName ?? r.episode_show_name)
    : (r.artistName ?? r.master_metadata_album_artist_name)
  const album = book ? r.audiobook_title : r.master_metadata_album_album_name
  const uri = book ? chapterUri : episode ? episodeUri : trackUri
  const type = book
    ? "chapter"
    : episode
      ? "episode"
      : title || creator || uri
        ? "track"
        : "unknown"
  return [
    iso,
    type,
    text(title),
    text(creator),
    text(album),
    String(ms),
    uri ?? "",
  ] as const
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
      const [first, ...rest] = batch
      chunks.push(
        new Blob([
          writeCsv(
            first!,
            rest,
            /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
          ),
        ])
      )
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
          preview.push(
            [row[0], row[2], row[3], row[5]].map((s) =>
              s.length > 512
                ? s.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
                : s
            )
          )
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
