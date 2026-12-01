import proj4 from "proj4"

import {
  findSystem,
  mercatorXYLimit,
  systemLabel,
  systems,
  webMercator,
  wgs84,
  type System,
} from "@workspace/geospatial/coordinate-systems"

const mercatorLatitudeLimit = 85.0511287798066

function parseCoordinate(value: string) {
  const text = value
    .trim()
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) % 16))
    .replace(/[,٫]/g, ".")
    .replace("−", "-")
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)
    ? Number(text)
    : Number.NaN
}

function project(source: System, target: System, xText: string, yText: string) {
  const x = parseCoordinate(xText)
  const y = parseCoordinate(yText)
  if (!Number.isFinite(x) || !Number.isFinite(y)) return
  if (source.geographic && (Math.abs(x) > 180 || Math.abs(y) > 90)) return
  if (
    source.code === 3857 &&
    Math.max(Math.abs(x), Math.abs(y)) > mercatorXYLimit + 0.0005
  )
    return

  try {
    const from = source.definition ?? `EPSG:${source.code}`
    const to = target.definition ?? `EPSG:${target.code}`
    const clampMercator = (value: number) =>
      Math.max(-mercatorXYLimit, Math.min(mercatorXYLimit, value))
    const input: [number, number] =
      source.code === 3857 ? [clampMercator(x), clampMercator(y)] : [x, y]
    if (
      target.code === 3857 &&
      Math.abs(proj4(from, "EPSG:4326", input)[1]) >
        mercatorLatitudeLimit + 5e-9
    )
      return

    const output = source.code === target.code ? input : proj4(from, to, input)
    if (!output.every(Number.isFinite)) return
    return output.map((value) =>
      String(Number(value.toFixed(target.geographic ? 8 : 3)))
    ) as [string, string]
  } catch {
    return
  }
}

export { findSystem, project, systemLabel, systems, webMercator, wgs84 }
export type { System }
