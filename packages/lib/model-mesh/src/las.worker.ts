import { decodeLas } from "./las-data"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    const cloud = await decodeLas(data)
    const transfer = [cloud.positions.buffer]
    if (cloud.colors) transfer.push(cloud.colors.buffer)
    self.postMessage(cloud, { transfer })
  } catch {
    self.postMessage(null)
  }
}
