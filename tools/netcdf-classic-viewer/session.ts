import { NetCDFReader } from "netcdfjs"
import type { Attribute, Dimension, Info, Sample } from "./types"

const dataTypes = {
  byte: { size: 1, label: "NC_BYTE" },
  char: { size: 1, label: "NC_CHAR" },
  short: { size: 2, label: "NC_SHORT" },
  int: { size: 4, label: "NC_INT" },
  float: { size: 4, label: "NC_FLOAT" },
  double: { size: 8, label: "NC_DOUBLE" },
} as const
type NcType = keyof typeof dataTypes
type RawAttribute = NetCDFReader["globalAttributes"][number]

const textDecoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })

function decodeText(raw: string) {
  if (/^[ -~]*$/.test(raw)) return raw
  // netcdfjs's readChars exposes the header bytes as code points.
  const bytes = Uint8Array.from(raw, (char) => char.charCodeAt(0))
  try {
    return textDecoder.decode(bytes)
  } catch {
    return raw.replace(/[\uFF80-\uFFFF]/g, (char) =>
      String.fromCharCode(char.charCodeAt(0) & 0xff)
    )
  }
}

function dataType(type: string): NcType {
  if (Object.hasOwn(dataTypes, type)) return type as NcType
  throw new Error("Unknown NetCDF data type")
}

function numberText(value: number) {
  return Object.is(value, -0) ? "-0" : String(value)
}

function attributeInfo(attribute: RawAttribute): Attribute {
  const type = dataType(attribute.type)
  const raw: number | string | number[] = attribute.value
  const values = Array.isArray(raw)
    ? raw.map((value) =>
        numberText(type === "byte" && value > 127 ? value - 256 : value)
      )
    : null
  return {
    name: decodeText(attribute.name),
    type: dataTypes[type].label,
    value: values
      ? values.length === 1
        ? values[0]!
        : `[${values.join(", ")}]`
      : typeof raw === "number"
        ? numberText(raw)
        : decodeText(raw as string),
  }
}

export class UnsupportedFormat extends Error {}

async function readHeader(file: Blob) {
  const first = new Uint8Array(await file.slice(0, 4).arrayBuffer())
  const prefix = String.fromCharCode(...first.subarray(0, 3))
  if (prefix !== "CDF") {
    if (
      first[0] === 137 &&
      String.fromCharCode(...first.subarray(1)) === "HDF"
    ) {
      throw new UnsupportedFormat("NetCDF-4 or HDF5")
    }
    throw new Error("Unrecognized NetCDF header")
  }
  const version = first[3]
  if (version !== 1 && version !== 2)
    throw new UnsupportedFormat("Unsupported version")
  // Keep malformed headers from causing a buffered read of the entire dataset.
  const maxLength = Math.min(file.size, 32 * 1024 ** 2)
  let length = Math.min(maxLength, 65536)
  while (true) {
    try {
      const reader = new NetCDFReader(await file.slice(0, length).arrayBuffer())
      return {
        reader,
        format: version === 1 ? ("CDF-1" as const) : ("CDF-2" as const),
      }
    } catch (error) {
      if (!(error instanceof RangeError) || length >= maxLength) throw error
      length = Math.min(maxLength, length * 2)
    }
  }
}

function elementCount(dimensions: Dimension[]) {
  return dimensions.reduce((size, dimension) => size * dimension.length, 1)
}

function readValue(bytes: DataView, offset: number, type: NcType) {
  switch (type) {
    case "byte":
      return numberText(bytes.getInt8(offset))
    case "char": {
      const value = bytes.getUint8(offset)
      return value >= 32 && value < 127
        ? JSON.stringify(String.fromCharCode(value))
        : "\\x" + value.toString(16).padStart(2, "0")
    }
    case "short":
      return numberText(bytes.getInt16(offset))
    case "int":
      return numberText(bytes.getInt32(offset))
    case "float":
      return numberText(bytes.getFloat32(offset))
    case "double":
      return numberText(bytes.getFloat64(offset))
  }
}

export class NcSession {
  static async open(file: Blob) {
    const { reader, format } = await readHeader(file)
    return new NcSession(file, reader, format)
  }

  readonly info: Info
  private readonly variables: NetCDFReader["variables"]
  private readonly recordStride: number

  private constructor(
    private file: Blob,
    reader: NetCDFReader,
    format: Info["format"]
  ) {
    this.variables = reader.variables ?? []
    const rawDimensions = reader.dimensions ?? []
    const recordVariables = this.variables.filter((variable) => variable.record)
    function recordBytes(variable: NetCDFReader["variables"][number]) {
      const elements = variable.dimensions
        .slice(1)
        .reduce((size, id) => size * rawDimensions[id]!.size, 1)
      return elements * dataTypes[dataType(variable.type)].size
    }
    // A file with only one record variable stores its records without padding.
    this.recordStride =
      recordVariables.length === 1
        ? recordBytes(recordVariables[0]!)
        : recordVariables.reduce(
            (size, variable) => size + Math.ceil(recordBytes(variable) / 4) * 4,
            0
          )
    const initialRecord = recordVariables.reduce(
      (start, variable) => Math.min(start, variable.offset),
      file.size
    )
    const { id, length } = reader.recordDimension
    const recordCount =
      length === 0xffffffff
        ? this.recordStride
          ? Math.floor((file.size - initialRecord) / this.recordStride)
          : 0
        : length
    const dimensions = rawDimensions.map(({ name, size }, index) => ({
      name: decodeText(name),
      length: index === id ? recordCount : size,
      unlimited: index === id,
    }))
    this.info = {
      format,
      dimensions,
      variables: this.variables.map((variable) => ({
        name: decodeText(variable.name),
        type: dataTypes[dataType(variable.type)].label,
        dimensions: variable.dimensions.map((dimension) => {
          if (!dimensions[dimension]) throw new Error("Invalid dimension index")
          return dimensions[dimension]
        }),
        attributes: variable.attributes.map(attributeInfo),
      })),
      attributes: reader.globalAttributes.map(attributeInfo),
    }
  }

  async sample(index: number): Promise<Sample> {
    const variable = this.variables[index]!
    const { dimensions } = this.info.variables[index]!
    const total = elementCount(dimensions)
    if (!Number.isSafeInteger(total)) throw new Error("Variable is too large")
    if (!total) return { values: [], total }
    const type = dataType(variable.type)
    const { size } = dataTypes[type]
    const perRecord = variable.record
      ? elementCount(dimensions.slice(1))
      : total
    const limit = Math.min(24, total)
    const values: string[] = []
    for (let record = 0; values.length < limit; record++) {
      const count = Math.min(perRecord, limit - values.length)
      const start = variable.offset + record * this.recordStride
      const view = new DataView(
        await this.file.slice(start, start + count * size).arrayBuffer()
      )
      for (let i = 0; i < count; i++)
        values.push(readValue(view, i * size, type))
    }
    return { values, total }
  }
}
