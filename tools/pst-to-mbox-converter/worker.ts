import { openPst, pstSource } from "@workspace/email/pst"
import { exportFolder, listFolders } from "./export"
import type { Archive, Folder } from "./export"

declare const FileReaderSync: new () => {
  readAsArrayBuffer(file: Blob): ArrayBuffer
}

export type Request = { file: File } | { folder: number }

export type Reply =
  | { kind: "folders"; folders: Folder[] }
  | ({ kind: "ready" } & NonNullable<ReturnType<typeof exportFolder>>)
  | { kind: "invalid" | "failed" }

let archive: Archive
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  let reply: Reply
  try {
    if ("file" in data) {
      const reader = new FileReaderSync()
      archive = await openPst(
        pstSource(data.file, (part) => reader.readAsArrayBuffer(part))
      )
      reply = { kind: "folders", folders: listFolders(archive) }
    } else {
      const result = exportFolder(archive, data.folder)
      reply = result ? { kind: "ready", ...result } : { kind: "failed" }
    }
  } catch {
    reply = { kind: "file" in data ? "invalid" : "failed" }
  }
  self.postMessage(reply)
}
