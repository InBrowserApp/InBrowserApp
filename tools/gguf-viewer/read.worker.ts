import { readGgufHeader } from "./header"

export type HeaderResponse = Awaited<ReturnType<typeof readGgufHeader>> | null

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    const header = await readGgufHeader(data)
    self.postMessage(header satisfies HeaderResponse)
  } catch {
    self.postMessage(null satisfies HeaderResponse)
  }
}
