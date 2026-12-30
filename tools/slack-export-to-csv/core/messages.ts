import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"
import { openZipArchive } from "@workspace/archive/zip"
import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"

export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }
export type Request = { files: File[] }
const mib = 1024 * 1024
const decoder = new TextDecoder("utf-8", { fatal: true })

const profiles = /(?:^|\/)(?:org_)?users\.json$/i
const daily = /(?:^|\/)\d{4}-\d{2}-\d{2}\.json$/i
const posts = new Set([
  "bot_message",
  "file_share",
  "file_comment",
  "me_message",
  "thread_broadcast",
  "reply_broadcast",
  "slackbot_response",
])

function text(value: unknown) {
  return typeof value === "string" ? value : ""
}

function message(
  raw:
    | (Record<string, unknown> & {
        user_profile?: { display_name?: unknown; real_name?: unknown }
        bot_profile?: { name?: unknown }
        file?: { name?: unknown; title?: unknown }
      })
    | null,
  folder: string,
  users: Map<string, string>
) {
  if (
    raw?.type !== "message" ||
    raw.hidden ||
    (raw.subtype != null && !posts.has(text(raw.subtype)))
  )
    return
  const ts = text(raw.ts)
  if (!/^\d{1,10}(?:\.\d{1,6})?$/.test(ts)) return
  const [seconds, fraction = ""] = ts.split(".")
  const utc = new Date(
    Number(seconds) * 1000 + Number(fraction.padEnd(3, "0").slice(0, 3))
  ).toISOString()
  const id = text(raw.user) || text(raw.bot_id)
  const sender =
    users.get(id) ||
    text(raw.username) ||
    text(raw.user_profile?.display_name) ||
    text(raw.user_profile?.real_name) ||
    text(raw.bot_profile?.name) ||
    id
  const names = Array.isArray(raw.files)
    ? raw.files.map((f) => text(f?.name) || text(f?.title)).filter(Boolean)
    : []
  return [
    utc,
    folder || text(raw.channel),
    sender,
    text(raw.text),
    id,
    ts,
    text(raw.thread_ts),
    names.join("\n") || text(raw.file?.name) || text(raw.file?.title),
    text(raw.subtype),
  ]
}

export async function convert({ files }: Request): Promise<Result> {
  const first = files[0]
  const archive = files.length === 1 && /\.zip$/i.test(first!.name)
  if (
    !first ||
    (!archive && files.some((f) => !f.name.toLowerCase().endsWith(".json")))
  )
    return { error: "error" }
  if (first.size > 512 * mib) return { error: "large" }
  const zip = archive
    ? await openZipArchive(first, "archive", { checkCrc32: true })
    : undefined
  try {
    const sources = zip
      ? zip.entries
          .filter(
            (e) =>
              e.kind === "file" &&
              !e.path.startsWith("__MACOSX/") &&
              (daily.test(e.path) || profiles.test(e.path))
          )
          .map(({ path, size }) => ({
            path,
            size,
            read: () => zip.readEntry(path),
          }))
      : files.map((file) => ({
          path: file.name,
          size: file.size,
          read: () => file,
        }))
    if (zip && new Set(sources.map((s) => s.path)).size !== sources.length)
      return { error: "error" }
    if (
      sources.some((s) => s.size > 16 * mib) ||
      sources.reduce((sum, s) => sum + s.size, 0) > 128 * mib
    )
      return { error: "large" }
    const header = new Blob([
      "\uFEFFtimestamp_utc,channel,sender,text,sender_id,ts,thread_ts,file_names,subtype,source\r\n",
    ])
    const chunks = [header]
    const preview: string[][] = []
    const batch: string[][] = []
    let total = 0,
      skipped = 0,
      batchLength = 0,
      output = header.size
    function flush() {
      const rows = csvPreview(batch)
      for (const row of rows.preview.slice(0, 10 - preview.length))
        preview.push(row.slice(0, 4).map(previewCell))
      const chunk = new Blob([rows.csv, "\r\n"])
      chunks.push(chunk)
      output += chunk.size
      batchLength = 0
      batch.length = 0
    }
    const users = new Map<string, string>()
    // Resolve members before daily files even if the directory appears last.
    sources.sort(
      (a, b) => Number(profiles.test(b.path)) - Number(profiles.test(a.path))
    )
    let records = 0
    for (const source of sources) {
      const blob = await source.read()
      const json = decoder.decode(await blob.arrayBuffer())
      if (exceedsJsonLimits(json, 1_000_000)) return { error: "large" }
      const data = JSON.parse(json)
      if (!Array.isArray(data)) return { error: "error" }
      records += data.length
      if (records > 250000) return { error: "large" }
      if (profiles.test(source.path)) {
        for (const member of data) {
          const id = text(member?.id)
          const name =
            text(member?.profile?.display_name) ||
            text(member?.real_name) ||
            text(member?.profile?.real_name) ||
            text(member?.name)
          if (id && name) users.set(id, name)
        }
        continue
      }
      const folder = source.path.split("/").at(-2) ?? ""
      const path = guardCsvDelimiters(source.path)
      for (const item of data) {
        const row = message(item, folder, users)
        if (!row) {
          skipped++
          continue
        }
        const cells = row.map(guardCsvDelimiters)
        cells.push(path)
        batch.push(cells)
        total++
        batchLength += cells.reduce((sum, c) => sum + c.length, 0)
        if (batch.length === 500 || batchLength >= mib) {
          flush()
          if (output > 128 * mib) return { error: "large" }
        }
      }
    }
    if (!total) return { error: "empty", skipped }
    if (batch.length) flush()
    if (output > 128 * mib) return { error: "large" }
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
