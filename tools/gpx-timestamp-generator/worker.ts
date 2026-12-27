import { readGpxFile } from "@workspace/geospatial/gpx"
import { readTrack, exportGpx, TrackLimitError, type Track } from "./core/gpx"

export type Summary = { count: number; distance: number; replace: boolean }
export type Result = Summary | "large" | "invalid" | "empty" | "stationary"
export type Timing = { start: number; duration: number }

let track: Track
self.onmessage = async ({ data }: MessageEvent<File | Timing>) => {
  try {
    if ("start" in data) {
      const xml = exportGpx(track, data.start, data.duration)
      self.postMessage(new Blob([xml], { type: "application/gpx+xml" }))
      return
    }
    if (data.size > 32 * 1024 * 1024) throw new TrackLimitError()
    track = readTrack(await readGpxFile(data))
    const count = track.points.length
    self.postMessage(
      track.distance > 0
        ? { count, distance: track.distance, replace: track.replace }
        : count
          ? "stationary"
          : "empty"
    )
  } catch (error) {
    self.postMessage(error instanceof TrackLimitError ? "large" : "invalid")
  }
}
