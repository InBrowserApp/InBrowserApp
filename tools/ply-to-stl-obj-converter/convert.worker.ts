import { convertPly } from "@workspace/model-mesh/ply-convert"
import type { PlyOutput } from "@workspace/model-mesh/ply-convert"

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; format: PlyOutput }>) => {
  try {
    self.postMessage(convertPly(await data.file.arrayBuffer(), data.format))
  } catch {
    self.postMessage(null)
  }
}
