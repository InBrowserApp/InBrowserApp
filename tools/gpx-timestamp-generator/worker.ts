import { readGpxFile } from "@workspace/geospatial/gpx"
import { readTrack, TrackLimitError, type Track } from "./core/gpx"

export type Result = Track | "large" | "invalid" | "empty" | "stationary"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    if (data.size > 32 * 1024 * 1024) throw new TrackLimitError()
    const track = readTrack(await readGpxFile(data))
    self.postMessage(
      track.distance > 0 ? track : track.points.length ? "stationary" : "empty"
    )
  } catch (error) {
    self.postMessage(error instanceof TrackLimitError ? "large" : "invalid")
  }
}
