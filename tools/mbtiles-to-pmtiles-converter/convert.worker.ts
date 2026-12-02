import { MBTilesError } from "@workspace/geospatial/mbtiles"
import {
  exampleMBTiles,
  openMBTiles,
} from "@workspace/geospatial/mbtiles-source"
import { ArchiveLimitError, convertMBTiles, maximumInputBytes } from "./convert"
import type { Conversion } from "./convert"
import type { TileOpenError } from "@workspace/geospatial/tile-archive"

export type Reply = { file: File; result: Conversion } | TileOpenError | "limit"

self.onmessage = async ({ data }: MessageEvent<File | "example">) => {
  try {
    const file = data === "example" ? await exampleMBTiles() : data
    if (file.size > maximumInputBytes) throw new ArchiveLimitError()
    const db = await openMBTiles(file)
    try {
      const result = await convertMBTiles(db)
      self.postMessage({ file, result } satisfies Reply, {
        transfer: [result.output],
      })
    } finally {
      db.close()
    }
  } catch (error) {
    const kind =
      error instanceof MBTilesError
        ? error.kind
        : error instanceof ArchiveLimitError
          ? "limit"
          : "invalid"
    self.postMessage(kind satisfies Reply)
  }
}
