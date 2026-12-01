import mproj from "mproj"
import type { Crs } from "@workspace/geospatial/crs"
import { presetPrj } from "./prj-catalog"

export function writePrj(crs: Crs) {
  const preset = presetPrj(crs.name)
  if (preset) return preset
  const definition = crs.definitionText
  if (/^(?:PROJCS|GEOGCS)\s*[[(]/i.test(definition)) return definition
  const proj = definition.startsWith("+")
    ? definition
    : mproj.internal.wkt2_to_proj4(definition)
  return mproj.internal.wkt_from_proj4(
    proj.replace(/(?:^|\s)\+units=degrees(?=$|\s)/gi, "")
  )
}
