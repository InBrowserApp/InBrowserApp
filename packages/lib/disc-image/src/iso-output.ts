import type { DiscSource } from "./source"

export type IsoOutput = {
  name: string
  size: number
  hasOtherTracks: boolean
  stream: () => ReadableStream<Uint8Array<ArrayBuffer>>
}

export function isoOutput(
  source: DiscSource,
  name: string,
  hasOtherTracks = false
): IsoOutput {
  return {
    name,
    size: source.size,
    hasOtherTracks,
    stream() {
      let offset = 0
      return new ReadableStream({
        async pull(controller) {
          if (offset === source.size) {
            controller.close()
            return
          }
          const bytes = await source.read(
            offset,
            Math.min(1024 * 1024, source.size - offset)
          )
          offset += bytes.length
          controller.enqueue(bytes)
        },
      })
    },
  }
}
