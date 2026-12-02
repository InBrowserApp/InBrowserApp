import { createZip } from "@workspace/archive/write-zip"
import { extractOfficeMedia, type MediaFile } from "./media"

export type Request =
  | { kind: "extract"; file: File }
  | { kind: "zip"; files: File[] }
export type Reply =
  | { kind: "media"; media: MediaFile[] }
  | { kind: "archive"; archive: Blob }
  | { kind: "error" }

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const reply: Reply =
      data.kind === "extract"
        ? { kind: "media", media: await extractOfficeMedia(data.file) }
        : {
            kind: "archive",
            archive: await createZip(
              data.files.map((file) => ({ path: file.name, file })),
              0,
              new AbortController().signal,
              () => {}
            ),
          }
    self.postMessage(reply)
  } catch {
    self.postMessage({ kind: "error" } satisfies Reply)
  }
}
