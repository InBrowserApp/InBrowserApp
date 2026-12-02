import {
  MBTilesError,
  readDetails,
  readTile,
} from "@workspace/geospatial/mbtiles"
import {
  exampleMBTiles,
  openMBTiles,
} from "@workspace/geospatial/mbtiles-source"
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
  const opened = await openMBTiles(
    file === "example" ? await exampleMBTiles() : file
  )
  database = opened
  return readDetails(opened)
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
    self.postMessage({ type: "tile", id: data.id, bytes } satisfies Reply, {
      transfer: bytes ? [bytes] : [],
    })
  } catch {
    self.postMessage({
      type: "tile",
      id: data.id,
      failed: true,
    } satisfies Reply)
  }
}
