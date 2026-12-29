import { maxBytes, maxVisits } from "../limits"
import type { Database, SqlJsStatic } from "sql.js"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Source = File | { titles: [string, string] }
export type Result =
  | { error: "large" | "invalid" | "error" | "empty" }
  | { total: number; sites: number; preview: string[][]; file: Blob }

const chromiumEpoch = 11644473600000000n
const headers = ["visited_utc", "hostname", "title", "url"]
const formula = /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u

function exportVisits(db: Database): Result {
  const tables = new Set(
    db
      .exec(
        "SELECT name FROM pragma_table_list WHERE schema='main' AND type='table'"
      )[0]
      ?.values.flat()
  )
  const firefox = tables.has("moz_historyvisits") && tables.has("moz_places")
  if (!firefox && !(tables.has("visits") && tables.has("urls")))
    return { error: "invalid" }
  // Chromium microseconds exceed Number.MAX_SAFE_INTEGER. Read the integer as text.
  const query = firefox
    ? "SELECT CAST(v.visit_date AS TEXT), p.url, p.title FROM moz_historyvisits v LEFT JOIN moz_places p ON p.id=v.place_id ORDER BY v.visit_date DESC, v.id DESC"
    : "SELECT CAST(v.visit_time AS TEXT), p.url, p.title FROM visits v LEFT JOIN urls p ON p.id=v.url ORDER BY v.visit_time DESC, v.id DESC"
  const stmt = db.prepare(query)
  const hosts = new Set<string>()
  const preview: string[][] = []
  const parts: Blob[] = [new Blob(["\uFEFF", writeCsv(headers, [])])]
  let bytes = parts[0]!.size
  let total = 0
  let batch: string[][] = []
  let length = 0
  function flush() {
    const [first, ...rest] = batch
    const part = new Blob([writeCsv(first!, rest, formula)])
    parts.push(part)
    bytes += part.size
    batch = []
    length = 0
  }
  try {
    while (stmt.step()) {
      if (++total > maxVisits) return { error: "large" }
      const [time, url, title] = stmt.get()
      if (
        typeof time !== "string" ||
        !/^\d{1,19}$/.test(time) ||
        typeof url !== "string" ||
        !url.trim() ||
        (title !== null && typeof title !== "string")
      )
        return { error: "invalid" }
      const us = BigInt(time) - (firefox ? 0n : chromiumEpoch)
      if (us < 0n || us > 253402300799999999n) return { error: "invalid" }
      const utc =
        new Date(Number(us / 1000n)).toISOString().slice(0, -1) +
        String(us % 1000n).padStart(3, "0") +
        "Z"
      let host = ""
      try {
        host = new URL(url).hostname
      } catch {
        /* Keep nonstandard addresses exactly as stored. */
      }
      if (host) hosts.add(host)
      const row = [utc, host, title ?? "", url]
      if (total <= 10)
        preview.push(
          row
            .slice(0, 3)
            .map((value) =>
              value.length > 512
                ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
                : value
            )
        )
      length += url.length + host.length + (title?.length ?? 0) + utc.length
      if (length + bytes > maxBytes) return { error: "large" }
      batch.push(row.map(guardCsvDelimiters))
      if (batch.length === 1000 || length >= 1024 * 1024) flush()
    }
    if (!total) return { error: "empty" }
    if (batch.length) flush()
    if (bytes > maxBytes) return { error: "large" }
    return {
      total,
      sites: hosts.size,
      preview,
      file: new Blob(parts, { type: "text/csv;charset=utf-8" }),
    }
  } finally {
    stmt.free()
  }
}

export async function convert(
  SQL: SqlJsStatic,
  source: Source
): Promise<Result> {
  let bytes: Uint8Array | undefined
  if (!("titles" in source)) {
    if (source.size > maxBytes) return { error: "large" }
    const header = new Uint8Array(await source.slice(0, 16).arrayBuffer())
    if (
      source.size < 100 ||
      String.fromCharCode(...header) !== "SQLite format 3\0"
    )
      return { error: "invalid" }
    bytes = new Uint8Array(await source.arrayBuffer())
  }
  const db = new SQL.Database(bytes)
  try {
    if ("titles" in source) {
      db.run(`CREATE TABLE moz_places(id INTEGER PRIMARY KEY,url TEXT,title TEXT);
        CREATE TABLE moz_historyvisits(id INTEGER PRIMARY KEY,place_id INTEGER,visit_date INTEGER);
        INSERT INTO moz_historyvisits VALUES (1,1,1704067200123456),(2,2,1704063600000000),(3,1,1704060000000000);`)
      db.run(
        "INSERT INTO moz_places VALUES (1,'https://maps.example.org/parks',?),(2,'https://library.example.org/',?)",
        source.titles
      )
    }
    db.run(
      "PRAGMA trusted_schema=OFF; PRAGMA query_only=ON; PRAGMA cell_size_check=ON; PRAGMA hard_heap_limit=134217728;"
    )
    return exportVisits(db)
  } finally {
    db.close()
  }
}
