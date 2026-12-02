import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import sampleUrl from "./harbor-example.mbtiles?url"

export async function openMBTiles(file: Blob) {
  const config = {
    locateFile: () => wasmUrl,
    useOldExtensionFunctions: false,
  }
  const SQL = await initSqlJs(config)
  const database = new SQL.Database(new Uint8Array(await file.arrayBuffer()))
  database.run(
    "PRAGMA trusted_schema=OFF; PRAGMA query_only=ON; PRAGMA cell_size_check=ON;"
  )
  return database
}

export async function exampleMBTiles() {
  const response = await fetch(sampleUrl)
  if (!response.ok) throw new Error("Missing example")
  return new File([await response.blob()], "harbor-example.mbtiles", {
    type: "application/x-sqlite3",
  })
}
