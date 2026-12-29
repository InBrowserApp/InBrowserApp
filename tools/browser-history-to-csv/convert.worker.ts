import initSqlJs from "sql.js/dist/sql-wasm-browser.js"
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url"
import { convert, type Source, type Result } from "./core/history"

self.onmessage = async ({ data }: MessageEvent<Source>) => {
  try {
    const config = {
      locateFile: () => wasmUrl,
      useOldExtensionFunctions: false,
    }
    self.postMessage(await convert(await initSqlJs(config), data))
  } catch {
    self.postMessage({ error: "error" } satisfies Result)
  }
}
