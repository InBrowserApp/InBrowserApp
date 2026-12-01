import { readSafetensorsHeader, type SafetensorsHeader } from "./core/header"

export type ReaderResponse =
  | { status: "success"; header: SafetensorsHeader }
  | { status: "error" }

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const header = await readSafetensorsHeader(file)
    self.postMessage({ status: "success", header } satisfies ReaderResponse)
  } catch {
    self.postMessage({ status: "error" } satisfies ReaderResponse)
  }
}
