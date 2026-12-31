import { writeGpxTracks } from "@workspace/geospatial/gpx"

const loop = Array.from({ length: 161 }, (_, i) => {
  const angle = (i * Math.PI) / 80
  return {
    lat: 48.85 + 0.005 * Math.sin(angle * 2),
    lon: 2.31 + 0.015 * Math.sin(angle),
  }
})
export const example = writeGpxTracks([{ segments: [loop] }])
