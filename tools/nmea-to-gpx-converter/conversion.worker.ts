import { writeGpxTracks } from "@workspace/geospatial/gpx"
import { convertNmea } from "./nmea"
import type { Conversion } from "./nmea"

export type Request = { source: File | string; gap: number }
export type Result = Omit<Conversion, "segments"> & {
  segmentCount: number
  gpx: string
}
export type Reply = Result | "fileError"

// oxlint-disable-next-line no-control-regex -- XML 1.0 excludes these characters.
const invalidXml = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/gu

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const { source, gap } = data
    const text = typeof source === "string" ? source : await source.text()
    const name =
      typeof source === "string"
        ? undefined
        : source.name.replace(/\.[^.]*$/, "").replace(invalidXml, "")
    const { segments, ...summary } = convertNmea(text, gap)
    self.postMessage({
      ...summary,
      segmentCount: segments.length,
      gpx: writeGpxTracks([{ name, segments }]),
    } satisfies Reply)
  } catch {
    self.postMessage("fileError" satisfies Reply)
  }
}
