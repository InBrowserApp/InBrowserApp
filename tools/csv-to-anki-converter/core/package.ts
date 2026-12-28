import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import { createZip } from "@workspace/archive/write-zip"
import { database } from "./database"

export async function build(name: string, cards: string[][]) {
  const SQL = await initSqlJs({ locateFile: () => wasmUrl })
  const data = database(SQL, name, cards)
  const files = [
    new File([new Uint8Array(data)], "collection.anki2"),
    new File(["{}"], "media"),
  ]
  return createZip(
    files.map((file) => ({ file, path: file.name })),
    6,
    new AbortController().signal,
    () => {}
  )
}
