import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"
import { openZipArchive } from "@workspace/archive/zip"
import { note, type Labels, type Note } from "./transcript"

const limit = 64 * 1024 * 1024
export async function openFiles([file]: File[], labels: Labels) {
  if (!file) return "invalid"
  const notes: Note[] = []
  let count = 0,
    total = 0
  const fits = (size: number) => size <= limit && total + size <= 4 * limit
  async function append(blob: Blob) {
    if (!fits(blob.size)) return false
    total += blob.size
    const raw = new TextDecoder("utf-8", { fatal: true }).decode(
      await blob.arrayBuffer()
    )
    if (exceedsJsonLimits(raw, 1_000_000)) return false
    const data: unknown = JSON.parse(raw)
    const chats: unknown[] = Array.isArray(data) ? data : [data]
    count += chats.length
    if (count > 10000) return false
    for (const chat of chats) {
      const entry = note(chat, labels, notes.length + 1)
      if (entry) notes.push(entry)
    }
    return true
  }
  if (/\.zip$/i.test(file.name)) {
    const zip = await openZipArchive(file, "archive", { checkCrc32: true })
    try {
      const entries = zip.entries.filter(
        (e) =>
          e.kind === "file" &&
          !/^(__MACOSX|files)\//i.test(e.path) &&
          /^(?:[^/]+\/)?(?:chat_sessions\/[^/.][^/]*\.json|conversations\.json)$/i.test(
            e.path
          )
      )
      if (!entries.length) return "missing"
      if (entries.length > 10000) return "large"
      const directories = new Set(
        entries.map((e) => e.path.slice(0, e.path.lastIndexOf("/") + 1))
      )
      if (
        directories.size > 1 ||
        (entries.length > 1 &&
          entries.some((e) => /(^|\/)conversations\.json$/i.test(e.path)))
      )
        return "invalid"
      for (const entry of entries) {
        if (
          !fits(entry.size) ||
          !(await append(await zip.readEntry(entry.path)))
        )
          return "large"
      }
    } finally {
      await zip.dispose()
    }
  } else if (/\.json$/i.test(file.name)) {
    if (!(await append(file))) return "large"
  } else return "invalid"
  return notes.length ? { notes, skipped: count - notes.length } : "empty"
}
