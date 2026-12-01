import { readGpx, writeGpx } from "./gpx"
import { readKml, writeKml } from "./kml"

export function convert(input: string, reverse: boolean) {
  const items = reverse ? readKml(input) : readGpx(input)
  if (!items.length) throw new Error("No points or paths to convert")
  return reverse ? writeGpx(items) : writeKml(items)
}
