import {
  findNative,
  type NativeReply,
  type NativeRequest,
} from "./pdfium-search"

self.onmessage = async ({ data }: MessageEvent<NativeRequest>) => {
  const reply = (result: NativeReply) => self.postMessage(result)
  try {
    const matches = await findNative(data, (progress) => reply({ progress }))
    reply({ matches })
  } catch {
    reply({ failed: true })
  }
}
