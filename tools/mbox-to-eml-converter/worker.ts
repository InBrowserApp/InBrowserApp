import { indexMbox } from "@workspace/email/mbox"
import { exportMailbox } from "./export"

export type Reply =
  | { kind: "converting"; percent: number }
  | { kind: "ready"; count: number; zip: Blob }
  | { kind: "invalid" | "failed" }

function send(reply: Reply) {
  self.postMessage(reply)
}

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const entries = await indexMbox(file)
    send({ kind: "converting", percent: 0 })
    const zip = await exportMailbox(file, entries, (percent) => {
      send({ kind: "converting", percent })
    })
    send({ kind: "ready", count: entries.length, zip })
  } catch (reason) {
    send({
      kind:
        reason instanceof Error && reason.message === "invalid"
          ? "invalid"
          : "failed",
    })
  }
}
