import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import { geopackageExampleUrl } from "@workspace/geospatial/geopackage-example"
import { entriesOf, type Entry } from "@workspace/geospatial/geopackage"
import type { Database } from "sql.js"
import {
  GeoPackageConversionError,
  type Conversion,
  type ConversionError,
} from "./conversion"
import { readLayer } from "./read"
import { writeGeoPackage } from "./write"

export type Request =
  | { kind: "open"; file: File | "example" }
  | { kind: "layer"; index: number }

export type Reply =
  | { kind: "layers"; layers: Pick<Entry, "title" | "type">[] }
  | { kind: "converted"; index?: number; result: Conversion }
  | { kind: "error"; index?: number; error: ConversionError }

const config = { locateFile: () => wasmUrl, useOldExtensionFunctions: false }
let db: Database | undefined
let entries: Entry[] = []

async function readFile(file: File | "example") {
  const SQL = await initSqlJs(config)
  let input: Blob
  if (file === "example") {
    const response = await fetch(geopackageExampleUrl)
    if (!response.ok) throw new Error("Missing example")
    input = await response.blob()
  } else input = file

  const signature = new TextDecoder().decode(
    await input.slice(0, 16).arrayBuffer()
  )
  if (signature === "SQLite format 3\0") {
    db = new SQL.Database(new Uint8Array(await input.arrayBuffer()))
    db.run(
      "PRAGMA trusted_schema=OFF; PRAGMA query_only=ON; PRAGMA cell_size_check=ON;"
    )
    entries = entriesOf(db).filter(
      ({ type }) => type === "features" || type === "attributes"
    )
    if (!entries.length) throw new GeoPackageConversionError("empty")
    self.postMessage({
      kind: "layers",
      layers: entries.map(({ title, type }) => ({ title, type })),
    } satisfies Reply)
  } else {
    const target = new SQL.Database()
    try {
      const name =
        file === "example"
          ? "features"
          : file.name.replace(/\.(?:geojson|json)$/i, "") || "features"
      const result = writeGeoPackage(target, name, await input.text())
      self.postMessage({ kind: "converted", result } satisfies Reply)
    } finally {
      target.close()
    }
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.kind === "open") await readFile(data.file)
    else {
      const result = readLayer(db!, entries[data.index]!)
      self.postMessage({
        kind: "converted",
        index: data.index,
        result,
      } satisfies Reply)
    }
  } catch (error) {
    if (data.kind === "open") {
      db?.close()
      db = undefined
    }
    self.postMessage({
      kind: "error",
      index: data.kind === "layer" ? data.index : undefined,
      error:
        error instanceof GeoPackageConversionError
          ? error.kind
          : error instanceof Error && error.message === "invalidCoordinates"
            ? "invalidCoordinates"
            : "invalid",
    } satisfies Reply)
  }
}
