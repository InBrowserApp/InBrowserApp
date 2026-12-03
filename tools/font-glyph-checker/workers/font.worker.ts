import { readSfnt } from "@workspace/font-data"
import { decodeFont } from "@workspace/font-data/decode"

export type FontResponse = { cmap: ArrayBuffer } | { error: true }

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const bytes = await decodeFont(new Uint8Array(await file.arrayBuffer()))
    const map = readSfnt(bytes).tables.get("cmap")
    if (!map) throw new Error("Missing cmap table")
    const cmap = new Uint8Array(
      map.buffer,
      map.byteOffset,
      map.byteLength
    ).slice().buffer
    self.postMessage({ cmap } satisfies FontResponse, [cmap])
  } catch {
    self.postMessage({ error: true } satisfies FontResponse)
  }
}
