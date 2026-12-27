import { openZipArchive } from "@workspace/archive/zip"
import { conversations, note, type Labels, type Note } from "./transcript"

export type Batch = { notes: Note[]; skipped: number }
export type Failure = "invalid" | "missing" | "empty" | "large"
const limit = 64 * 1024 * 1024

export async function openFiles(
  files: File[],
  labels: Labels
): Promise<Batch | Failure> {
  const notes: Note[] = []
  let total = 0,
    count = 0
  const fits = (size: number) => size <= limit && total + size <= 4 * limit
  async function append(file: Blob) {
    if (!fits(file.size)) return false
    total += file.size
    const raw = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
    const chats = conversations(JSON.parse(raw))
    count += chats.length
    if (count > 10000) return false
    for (const chat of chats) {
      const entry = note(chat, labels, notes.length + 1)
      if (entry) notes.push(entry)
    }
    return true
  }
  if (files.length === 1 && /\.zip$/i.test(files[0]!.name)) {
    const zip = await openZipArchive(files[0]!)
    try {
      const entries = zip.entries.filter(
        (e) =>
          e.kind === "file" &&
          /(^|\/)conversations(?:-\d+)?\.json$/i.test(e.path) &&
          !e.path.startsWith("__MACOSX/")
      )
      if (!entries.length) return "missing"
      // Prefer the export root over similarly named attachments. Unpacked
      // exports may also have one enclosing folder.
      const roots = entries.filter((e) => !e.path.includes("/"))
      if (
        !roots.length &&
        new Set(entries.map((e) => e.path.slice(0, e.path.lastIndexOf("/"))))
          .size !== 1
      )
        return "invalid"
      for (const entry of roots.length ? roots : entries) {
        if (
          !fits(entry.size) ||
          !(await append(await zip.readEntry(entry.path)))
        )
          return "large"
      }
    } finally {
      await zip.dispose()
    }
  } else {
    if (!files.every((f) => /\.json$/i.test(f.name))) return "invalid"
    for (const file of files) if (!(await append(file))) return "large"
  }
  return notes.length ? { notes, skipped: count - notes.length } : "empty"
}
