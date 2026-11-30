import { exportArchive } from "./archive-export"
import { failure } from "./core/errors"

type ArchiveResult = Awaited<ReturnType<typeof exportArchive>>
export type ArchiveReply =
  | { kind: "progress"; done: number; total: number }
  | ({ kind: "ready" } & ArchiveResult)
  | { kind: "error"; reason: "archiveInvalid" | "archiveFailed" | "resource" }

function post(reply: ArchiveReply) {
  self.postMessage(reply)
}

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const result = await exportArchive(file, (done, total) => {
      post({ kind: "progress", done, total })
    })
    post({ kind: "ready", ...result })
  } catch (reason) {
    post({
      kind: "error",
      reason:
        reason instanceof Error && reason.message === "invalid"
          ? "archiveInvalid"
          : reason instanceof RangeError || failure(reason) === "resource"
            ? "resource"
            : "archiveFailed",
    })
  }
}
