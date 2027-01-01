import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"
import { openZipArchive } from "@workspace/archive/zip"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters, previewCell } from "@workspace/record-csv/preview"

type Group = { name: string; total: number; preview: string[][]; file: Blob }
export type Result =
  | { groups: Group[] }
  | { error: "error" | "empty" | "large" }
const formula = /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
const header =
  "\uFEFFplaylist_number,playlist,position,type,title,artist_or_show,album,added_date,spotify_uri\r\n"
const type = "text/csv;charset=utf-8"
function record(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v)
}
function text(v: unknown) {
  return typeof v === "string" ? v : ""
}
function item(v: unknown) {
  const row = record(v) ? v : {}
  const added = text(row.addedDate)
  for (const key of ["track", "episode", "localTrack", "audiobook"] as const) {
    const entry = row[key]
    if (!record(entry)) continue
    const uri = text(entry[key + "Uri"])
    return [
      key,
      text(entry[key + "Name"]) || text(entry.trackName),
      text(entry.artistName) || text(entry.showName) || text(entry.authorName),
      text(entry.albumName),
      added,
      /^spotify:(?:track|episode|audiobook):[A-Za-z0-9]+$/.test(uri) ? uri : "",
    ]
  }
  return ["unknown", "", "", "", added, ""]
}
function display(value: string) {
  return previewCell(formula.test(value) ? "'" + value : value)
}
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
        if (kind !== "file" || !/(?:^|\/)Playlist\d*\.json$/i.test(path))
          continue
        if (seen.has(path)) return { error: "error" }
        seen.add(path)
        sources.push({ size, read: () => zip.readEntry(path) })
      }
    } else for (const f of files) sources.push({ size: f.size, read: () => f })
    if (sources.reduce((n, f) => n + f.size, 0) > 64 * mib)
      return { error: "large" }
    const groups: Group[] = []
    const bodies: Blob[] = []
    const preview: string[][] = []
    const decoder = new TextDecoder("utf-8", { fatal: true })
    let total = 0,
      lists = 0,
      nameBytes = 0
    for (const source of sources) {
      const file = await source.read()
      const raw = decoder.decode(await file.arrayBuffer())
      if (exceedsJsonLimits(raw, 3_000_000, 600_000)) return { error: "large" }
      const data: unknown = JSON.parse(raw)
      if (!record(data) || !Array.isArray(data.playlists))
        return { error: "error" }
      lists += data.playlists.length
      if (lists > 5000) return { error: "large" }
      for (const list of data.playlists) {
        if (!record(list) || !Array.isArray(list.items))
          return { error: "error" }
        if (!list.items.length) continue
        total += list.items.length
        const name = guardCsvDelimiters(text(list.name))
        // The playlist name is repeated on every row. Bound the expanded output.
        if (total > 250000 || name.length > 1024) return { error: "large" }
        const encodedName = new Blob([writeCsv([name], [], formula)])
        nameBytes += encodedName.size * list.items.length
        if (nameBytes > 64 * mib) return { error: "large" }
        const index = String(groups.length + 1)
        const rows: string[][] = []
        const parts: Blob[] = []
        for (let i = 0; i < list.items.length; i += 1000) {
          const batch = list.items
            .slice(i, i + 1000)
            .map((value: unknown, j: number) => {
              const cells = item(value).map(guardCsvDelimiters)
              const pos = String(i + j + 1)
              if (rows.length < 10) {
                const sample = [name, pos, cells[1]!, cells[2]!].map(display)
                rows.push(sample)
                if (preview.length < 10) preview.push(sample)
              }
              return [index, name, pos, ...cells]
            })
          const [first, ...rest] = batch
          const part = new Blob([writeCsv(first!, rest, formula)])
          parts.push(part)
        }
        const body = new Blob(parts)
        bodies.push(body)
        groups.push({
          name: previewCell(name),
          total: list.items.length,
          preview: rows,
          file: new Blob([header, body], { type }),
        })
      }
    }
    if (!total) return { error: "empty" }
    if (groups.length === 1) return { groups }
    groups.unshift({
      name: "",
      total,
      preview,
      file: new Blob([header, ...bodies], { type }),
    })
    return { groups }
  } finally {
    await zip?.dispose()
  }
}
