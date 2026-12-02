import { Color, SRGBColorSpace, Vector3 } from "three"
import { readPlyHeader } from "./ply-header"
import { triangulatePolygon } from "./triangulate-polygon"

import type { Element, Scalar } from "./ply-header"

const binary = {
  i8: [1, "getInt8"],
  u8: [1, "getUint8"],
  i16: [2, "getInt16"],
  u16: [2, "getUint16"],
  i32: [4, "getInt32"],
  u32: [4, "getUint32"],
  f32: [4, "getFloat32"],
  f64: [8, "getFloat64"],
} as const

function asciiReader(bytes: Uint8Array) {
  const text = new TextDecoder().decode(bytes)
  const token = /\s*(\S+)/y
  return () => {
    const next = token.exec(text)
    if (!next) throw new Error("Truncated ASCII PLY data")
    return Number(next[1])
  }
}

function binaryReader(bytes: Uint8Array, littleEndian: boolean) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  let offset = 0
  return (type: Scalar) => {
    const [size, read] = binary[type]
    const value = view[read](offset, littleEndian)
    offset += size
    return value
  }
}

function propertyIndexes(element: Element, names: string[][]) {
  const indexes = names.map((aliases) =>
    element.properties.findIndex(
      (property) => !property.countType && aliases.includes(property.name)
    )
  )
  return indexes.every((index) => index >= 0) ? indexes : undefined
}

function colorDenominator(type: Scalar) {
  if (type === "u16") return 65535
  return type.startsWith("f") ? 1 : 255
}

function appendPolygon(
  polygon: number[],
  positions: Float32Array | Float64Array,
  indices: number[]
) {
  if (polygon.length === 3) {
    indices.push(polygon[0]!, polygon[1]!, polygon[2]!)
    return
  }
  const origin = new Vector3().fromArray(positions, polygon[0]! * 3)
  const points = polygon.map((index) =>
    new Vector3().fromArray(positions, index * 3).sub(origin)
  )
  for (const triangle of triangulatePolygon(points)) {
    indices.push(
      polygon[triangle[0]!]!,
      polygon[triangle[1]!]!,
      polygon[triangle[2]!]!
    )
  }
}

type PlyAttributes = {
  normals?: Float32Array<ArrayBuffer>
  colors?: Float32Array<ArrayBuffer>
  indices?: Uint32Array<ArrayBuffer>
}
export type PlyData = PlyAttributes & { positions: Float32Array<ArrayBuffer> }
type PlySourceData = PlyAttributes & { positions: Float64Array<ArrayBuffer> }

export function parsePly(buffer: ArrayBuffer): PlyData
export function parsePly(
  buffer: ArrayBuffer,
  coordinates: "source"
): PlySourceData
export function parsePly(
  buffer: ArrayBuffer,
  coordinates?: "source"
): PlyAttributes & {
  positions: PlyData["positions"] | PlySourceData["positions"]
} {
  const bytes = new Uint8Array(buffer)
  const { encoding, elements, start } = readPlyHeader(bytes)
  const body = bytes.subarray(start)
  const ascii = encoding === "ascii"
  const minimum = elements.reduce((total, { count, properties }) => {
    if (count && !properties.length)
      throw new Error("PLY element has no properties")
    return (
      total +
      count *
        properties.reduce(
          (sum, { type, countType }) =>
            sum + (ascii ? 1 : binary[countType ?? type][0]),
          0
        )
    )
  }, 0)
  if (minimum > body.length) throw new Error("Truncated PLY data")
  const vertex = elements.find(({ name }) => name === "vertex")
  if (!vertex?.count) throw new Error("Missing PLY vertices")
  const coordinateChannels = propertyIndexes(vertex, [["x"], ["y"], ["z"]])
  if (!coordinateChannels) throw new Error("Missing PLY coordinates")
  const normalChannels = propertyIndexes(vertex, [["nx"], ["ny"], ["nz"]])
  const colorChannels = propertyIndexes(vertex, [
    ["red", "r", "diffuse_red"],
    ["green", "g", "diffuse_green"],
    ["blue", "b", "diffuse_blue"],
  ])
  const colorScales = colorChannels?.map((index) =>
    colorDenominator(vertex.properties[index]!.type)
  )
  const positions =
    coordinates === "source"
      ? new Float64Array(vertex.count * 3)
      : new Float32Array(vertex.count * 3)
  const normals = normalChannels && new Float32Array(positions.length)
  const colors = colorChannels && new Float32Array(positions.length)
  const origin = new Float64Array(3)
  const color = new Color()
  let normalsValid = true
  let colorsValid = true
  let positionsReady = false
  let hasFaces = false
  const beforeVertices: number[][] = []
  const indices: number[] = []
  const read = ascii
    ? asciiReader(body)
    : binaryReader(body, encoding === "binary_little_endian")

  function writeVertex(values: Float64Array, row: number) {
    const offset = row * 3
    for (const [axis, channel] of coordinateChannels!.entries()) {
      const value = values[channel]!
      if (row === 0) origin[axis] = value
      positions[offset + axis] =
        coordinates === "source" ? value : value - origin[axis]!
      if (!Number.isFinite(positions[offset + axis]))
        throw new Error("Invalid PLY position")
    }
    if (normals && normalChannels) {
      for (const [axis, channel] of normalChannels.entries()) {
        normals[offset + axis] = values[channel]!
        normalsValid &&= Number.isFinite(normals[offset + axis])
      }
    }
    if (colors && colorChannels && colorScales) {
      const r = values[colorChannels[0]!]! / colorScales[0]!
      const g = values[colorChannels[1]!]! / colorScales[1]!
      const b = values[colorChannels[2]!]! / colorScales[2]!
      colorsValid &&= Number.isFinite(r + g + b)
      color.setRGB(r, g, b, SRGBColorSpace).toArray(colors, offset)
    }
  }

  for (const element of elements) {
    const isFace = element.name === "face" && element.count > 0
    const listIndex = isFace
      ? element.properties.findIndex(
          ({ name, countType }) =>
            countType && (name === "vertex_indices" || name === "vertex_index")
        )
      : -1
    if (isFace && listIndex < 0) throw new Error("Missing PLY face indices")
    hasFaces ||= isFace
    const values = new Float64Array(element.properties.length)
    const polygon: number[] = []
    for (let row = 0; row < element.count; row++) {
      polygon.length = 0
      for (let index = 0; index < element.properties.length; index++) {
        const { type, countType } = element.properties[index]!
        if (!countType) {
          values[index] = read(type)
          continue
        }
        const length = read(countType)
        if (!Number.isSafeInteger(length) || length < 0 || length > body.length)
          throw new Error("Invalid PLY list count")
        for (let item = 0; item < length; item++) {
          const value = read(type)
          if (index === listIndex) {
            if (!Number.isInteger(value) || value < 0 || value >= vertex.count)
              throw new Error("Invalid PLY face index")
            polygon.push(value)
          }
        }
      }
      if (element === vertex) writeVertex(values, row)
      if (isFace) {
        if (polygon.length < 3) throw new Error("Invalid PLY face")
        if (positionsReady) appendPolygon(polygon, positions, indices)
        else beforeVertices.push(polygon.slice())
      }
    }
    if (element === vertex) {
      positionsReady = true
      for (const polygon of beforeVertices)
        appendPolygon(polygon, positions, indices)
      beforeVertices.length = 0
    }
  }
  if (hasFaces && !indices.length) throw new Error("No drawable PLY faces")
  return {
    positions,
    normals: normalsValid ? normals : undefined,
    colors: colorsValid ? colors : undefined,
    indices: hasFaces ? Uint32Array.from(indices) : undefined,
  }
}
