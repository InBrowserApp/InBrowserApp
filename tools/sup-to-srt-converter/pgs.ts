import initialize, { PgsParser } from "libbitsub/pkg"

import { frameImage } from "./bitmap"

export type Timing = {
  index: number
  start: number
  end: number | null
}

export type SubtitleTrack = {
  cues: Timing[]
  image: (index: number) => ImageData | undefined
  dispose: () => void
}

let loading: ReturnType<typeof initialize> | undefined

export async function openPgs(file: File): Promise<SubtitleTrack> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (bytes[0] !== 0x50 || bytes[1] !== 0x47) {
    throw new Error("Expected a PGS subtitle stream")
  }
  await (loading ??= initialize().catch((error: unknown) => {
    loading = undefined
    throw error
  }))
  const parser = new PgsParser()
  try {
    parser.parse(bytes)
    const cues: Timing[] = []
    const timestamps = parser.getTimestamps()
    for (const [index, start] of timestamps.entries()) {
      if (!parser.getCueCompositionCount(index)) continue
      const end = timestamps[index + 1]
      // A final display set without a following transition has no source end time.
      if (end !== undefined && end <= start) continue
      cues.push({ index, start, end: end ?? null })
    }
    return {
      cues,
      image(index) {
        const frame = parser.renderAtIndex(index)
        if (!frame) return undefined
        try {
          return frameImage(frame)
        } catch {
          return undefined
        } finally {
          frame.free()
          parser.clearCache()
        }
      },
      dispose: () => parser.free(),
    }
  } catch (error) {
    parser.free()
    throw error
  }
}
