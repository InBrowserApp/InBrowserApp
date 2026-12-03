import { readSfnt } from "@workspace/font-data"
import { decodeFont } from "@workspace/font-data/decode"

export type FontResponse =
  | { cmap: ArrayBuffer; glyphCount: number }
  | { error: true }

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const bytes = await decodeFont(new Uint8Array(await file.arrayBuffer()))
    const { tables } = readSfnt(bytes)
    const map = tables.get("cmap")
    const maxp = tables.get("maxp")
    if (!map || !maxp) throw new Error("Missing font tables")
    const cmap = new Uint8Array(
      map.buffer,
      map.byteOffset,
      map.byteLength
    ).slice().buffer
    self.postMessage(
      { cmap, glyphCount: maxp.getUint16(4) } satisfies FontResponse,
      [cmap]
    )
  } catch {
    self.postMessage({ error: true } satisfies FontResponse)
  }
}
