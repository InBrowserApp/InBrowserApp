import { readNetLog, sourceEvents } from "./netlog"
import { fileLimit } from "./types"
import type { Request, Response } from "./types"

let log: ReturnType<typeof readNetLog> | undefined
const send = (response: Response) => self.postMessage(response)

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.kind === "details") {
      if (log)
        send({
          kind: "details",
          key: data.key,
          page: data.page,
          events: sourceEvents(log, data.key, data.page),
        })
      return
    }
    if (data.file.size > fileLimit * 1024 * 1024) {
      send({ kind: "error", reason: "tooLarge" })
      return
    }
    log = readNetLog(JSON.parse(await data.file.text()))
    send({ kind: "opened", sources: log.sources, count: log.count })
  } catch {
    send({ kind: "error", reason: "invalid" })
  }
}
