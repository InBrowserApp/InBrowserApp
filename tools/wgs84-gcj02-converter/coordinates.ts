import gcoord from "gcoord"
import { parseNumber } from "@workspace/localized-number"
import outline from "./mainland-outline.json"

export type System = "WGS84" | "GCJ-02"
type Location = [latitude: number, longitude: number]

export function decimal(text: string, lang: string, limit: number) {
  const localized = parseNumber(text, lang)
  if (localized.kind === "valid" && Math.abs(localized.value) <= limit) {
    return localized.value
  }
  const portable = parseNumber(text, "en")
  return portable.kind === "valid" && Math.abs(portable.value) <= limit
    ? portable.value
    : undefined
}

function inRing(latitude: number, longitude: number, ring: number[][]) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x, y] = ring[i]!
    const [previousX, previousY] = ring[j]!
    if (
      y! > latitude !== previousY! > latitude &&
      longitude < x! + ((previousX! - x!) * (latitude - y!)) / (previousY! - y!)
    ) {
      inside = !inside
    }
  }
  return inside
}

function inCoverage([latitude, longitude]: Location) {
  return outline.polygons.some(
    ([shell, ...holes]) =>
      inRing(latitude, longitude, shell!) &&
      holes.every((hole) => !inRing(latitude, longitude, hole))
  )
}

export function transformCoordinates(
  location: Location,
  from: System
): Location | undefined {
  const [latitude, longitude] = location
  if (from === "WGS84" && !inCoverage(location)) return undefined
  const [x, y] =
    from === "WGS84"
      ? gcoord.transform([longitude, latitude], gcoord.WGS84, gcoord.GCJ02)
      : gcoord.transform([longitude, latitude], gcoord.GCJ02, gcoord.WGS84)
  const converted: Location = [y!, x!]
  return from === "WGS84" || inCoverage(converted) ? converted : undefined
}
