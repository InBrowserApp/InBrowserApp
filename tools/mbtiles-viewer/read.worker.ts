import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import sampleUrl from "./harbor-example.mbtiles?url"
import { MBTilesError, readDetails, readTile } from "./read"
import type { Database } from "sql.js"
import type {
  TileArchiveDetails,
  TileOpenError,
} from "@workspace/geospatial/tile-archive"

export type Request =
  | { type: "open"; file: File | "example" }
  | { type: "tile"; id: number; z: number; x: number; y: number }

export type Reply =
  | { type: "open"; details: TileArchiveDetails }
  | { type: "open"; error: TileOpenError }
  | { type: "tile"; id: number; bytes?: ArrayBuffer; failed?: true }

let database: Database | undefined

async function open(file: File | "example") {
  const config = {
    locateFile: () => wasmUrl,
    useOldExtensionFunctions: false,
  }
  const SQL = await initSqlJs(config)
  let buffer: ArrayBuffer
  if (file === "example") {
    const response = await fetch(sampleUrl)
    if (!response.ok) throw new Error("Missing example")
    buffer = await response.arrayBuffer()
  } else buffer = await file.arrayBuffer()
  database = new SQL.Database(new Uint8Array(buffer))
  database.run(
    "PRAGMA trusted_schema=OFF; PRAGMA query_only=ON; PRAGMA cell_size_check=ON;"
  )
  return readDetails(database)
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") {
    try {
      const details = await open(data.file)
      self.postMessage({ type: "open", details } satisfies Reply)
    } catch (error) {
      database?.close()
      database = undefined
      self.postMessage({
        type: "open",
        error: error instanceof MBTilesError ? error.kind : "invalid",
      } satisfies Reply)
    }
    return
  }
  try {
    const bytes = readTile(database!, data.z, data.x, data.y)
    self.postMessage(
      { type: "tile", id: data.id, bytes } satisfies Reply,
      bytes ? [bytes] : []
    )
  } catch {
    self.postMessage({
      type: "tile",
      id: data.id,
      failed: true,
    } satisfies Reply)
  }
}
