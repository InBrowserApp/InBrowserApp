import type { File as HdfFile } from "h5wasm"
import { describeObject, openFile, readSlice } from "./session"
import type { Request, Response } from "./types"

let file: HdfFile | undefined

self.onmessage = async ({ data: { id, command } }: MessageEvent<Request>) => {
  try {
    if (command.type === "open") {
      file = await openFile(command.file)
      self.postMessage({
        id,
        info: describeObject(file, "/"),
      } satisfies Response)
    } else if (file) {
      const info =
        command.type === "inspect"
          ? describeObject(file, command.path)
          : readSlice(file, command.path, command.coordinates)
      self.postMessage({ id, info } satisfies Response)
    }
  } catch {
    self.postMessage({ id, error: true } satisfies Response)
  }
}
