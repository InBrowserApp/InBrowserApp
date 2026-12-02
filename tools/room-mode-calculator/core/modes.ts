import { parseNumber } from "@workspace/localized-number"

export type Coordinates = readonly [number, number, number]
export type Dimensions = readonly [string, string, string]
export type Unit = "m" | "ft"
export type Mode = {
  indices: Coordinates
  frequency: number
  type: "axial" | "tangential" | "oblique"
}

const metersPerFoot = 0.3048
const speedOfSound = 343
const modeCount = 24
const modeTypes = ["axial", "tangential", "oblique"] as const

export const axes = ["length", "width", "height"] as const
export const planeAxes = {
  top: [0, 1, 2],
  front: [0, 2, 1],
  side: [1, 2, 0],
} as const
export type Plane = keyof typeof planeAxes

export function readDimensions(
  draft: Dimensions,
  unit: Unit,
  language: string
): Coordinates | undefined {
  const [length, width, height] = draft.map((value) =>
    readDimension(value, language)
  )
  if (!length || !width || !height) return undefined
  return unit === "ft"
    ? [
        convertDimension(length, "m"),
        convertDimension(width, "m"),
        convertDimension(height, "m"),
      ]
    : [length, width, height]
}

export function readDimension(value: string, language: string) {
  const result = parseNumber(value, language)
  return result.kind === "valid" && result.value > 0 ? result.value : undefined
}

export function convertDimension(value: number, to: Unit) {
  return to === "ft" ? value / metersPerFoot : value * metersPerFoot
}

export function lowestModes(dimensions: Coordinates) {
  const [length, width, height] = dimensions
  const longest = Math.max(length, width, height)
  // The first 24 axial modes along the longest axis bound the first 24 overall.
  const limitX = Math.ceil((length / longest) * modeCount)
  const limitY = Math.ceil((width / longest) * modeCount)
  const limitZ = Math.ceil((height / longest) * modeCount)
  const modes: Mode[] = []
  for (let x = 0; x <= limitX; x++) {
    for (let y = 0; y <= limitY; y++) {
      for (let z = 0; z <= limitZ; z++) {
        const nonzero = Number(x > 0) + Number(y > 0) + Number(z > 0)
        if (nonzero === 0) continue
        modes.push({
          indices: [x, y, z],
          frequency:
            (speedOfSound / 2) * Math.hypot(x / length, y / width, z / height),
          type: modeTypes[nonzero - 1]!,
        })
      }
    }
  }
  return modes.sort((a, b) => a.frequency - b.frequency).slice(0, modeCount)
}

export function pressureSlice(
  indices: Coordinates,
  plane: Plane,
  fraction: number,
  resolution: number
) {
  const [x, y, fixed] = planeAxes[plane]
  const scale = Math.cos(Math.PI * indices[fixed] * fraction)
  const along = (axis: number, point: number) =>
    Math.cos((Math.PI * indices[axis]! * point) / (resolution - 1))
  const columns = Array.from({ length: resolution }, (_, index) =>
    along(x, index)
  )
  const amplitudes = columns.flatMap((_, row) => {
    const rowAmplitude = scale * along(y, resolution - 1 - row)
    return columns.map((column) => Math.abs(column * rowAmplitude))
  })
  return { amplitudes, nodal: Math.abs(scale) < 1e-12 }
}
