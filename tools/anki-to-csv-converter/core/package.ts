import { openZipArchive } from "@workspace/archive/zip"
import { Decompress } from "fzstd"
import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import type { Database } from "sql.js"
import { exportNotes, type Request, type Result } from "./notes"

const mib = 1024 * 1024
const limit = 32 * mib
const large = new Error("large")

// Anki writes a single Zstandard frame. Check its allocation requirements
// before fzstd reserves the history window (RFC 8878 sections 3.1.1–3.1.2).
function checkFrame(data: Uint8Array) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength)
  if (view.getUint32(0, true) !== 0xfd2fb528)
    throw new Error("Invalid Zstandard frame")
  const flags = view.getUint8(4)
  const single = (flags & 32) !== 0
  let offset = 5
  // Descriptor 120 means 2^(10 + 15) bytes, with no extra mantissa.
  if (!single && view.getUint8(offset++) > 120) throw large
  offset += [0, 1, 2, 4][flags & 3]!
  const sizeBytes = [Number(single), 2, 4, 8][flags >> 6]!
  // One- and two-byte lengths cannot exceed the limit.
  if (sizeBytes >= 4 && view.getUint32(offset, true) > limit) throw large
  if (sizeBytes === 8 && view.getUint32(offset + 4, true) !== 0) throw large
  offset += sizeBytes
  // Reject trailing frames so a second header cannot bypass the window cap.
  for (;;) {
    const header =
      view.getUint16(offset, true) + (view.getUint8(offset + 2) << 16)
    offset += 3 + ((header & 6) === 2 ? 1 : header >>> 3)
    if (header & 1) break
  }
  if (offset + (flags & 4) !== data.length)
    throw new Error("Invalid frame length")
}

async function database(file: File) {
  const zip = await openZipArchive(file, "archive", { checkCrc32: true })
  try {
    // Newer decks also contain a placeholder for old versions of Anki.
    const name = [
      "collection.anki21b",
      "collection.anki21",
      "collection.anki2",
    ].find((path) => zip.entries.some((e) => e.path === path))
    if (!name) throw new Error("Missing collection")
    const entries = zip.entries.filter((e) => e.path === name)
    if (entries.length !== 1) throw new Error("Ambiguous collection")
    if (entries[0]!.size > limit) throw large
    const data = new Uint8Array(await (await zip.readEntry(name)).arrayBuffer())
    if (name !== "collection.anki21b") return data
    checkFrame(data)
    const parts: BlobPart[] = []
    let size = 0
    const stream = new Decompress((chunk) => {
      size += chunk.length
      if (size > limit) throw large
      parts.push(new Uint8Array(chunk))
    })
    stream.push(data, true)
    return new Uint8Array(await new Blob(parts).arrayBuffer())
  } finally {
    await zip.dispose()
  }
}

function* rows(db: Database) {
  const query = db.prepare(
    // sql.js stops at the first NUL in a text value. Reject truncated notes.
    `SELECT CASE WHEN instr(flds,char(0)) OR instr(tags,char(0)) THEN NULL ELSE flds END,
            tags FROM notes ORDER BY id LIMIT 50001`
  )
  try {
    while (query.step()) yield query.get()
  } finally {
    query.free()
  }
}

export async function convert({ file, html }: Request): Promise<Result> {
  if (!file)
    return exportNotes(
      [
        ["<b>Paris</b>\x1fFrance", "geography"],
        ["Tokyo\x1fJapan", "geography asia"],
        ["Lima\x1fPeru", ""],
      ],
      html
    )
  if (file.size > 200 * mib) return { error: "large" }
  try {
    const data = await database(file)
    const SQL = await initSqlJs({ locateFile: () => wasmUrl })
    const db = new SQL.Database(data)
    try {
      db.run("PRAGMA trusted_schema=OFF; PRAGMA query_only=ON")
      if (
        !db.exec(
          "SELECT 1 FROM sqlite_master WHERE name='notes' AND type='table' AND sql LIKE 'CREATE TABLE %'"
        ).length
      )
        return { error: "error" }
      return exportNotes(rows(db), html)
    } finally {
      db.close()
    }
  } catch (error) {
    return { error: error === large ? "large" : "error" }
  }
}
