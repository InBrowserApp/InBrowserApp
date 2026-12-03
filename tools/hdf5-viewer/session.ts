import {
  BrokenSoftLink,
  Dataset,
  Datatype,
  ExternalLink,
  File,
  Group,
  Reference,
  ready,
} from "h5wasm"
import type { Entity, Metadata, OutputData } from "h5wasm"
import { COLUMNS, ROWS } from "./types"
import type { Attribute, Coordinates, Entry, ObjectInfo, Slice } from "./types"

const mountPoint = "/selected-file"
const mountName = "input.h5"
const typeNames: Record<number, string> = {
  2: "Time",
  4: "Bitfield",
  5: "Opaque",
  6: "Compound",
  7: "Reference",
  8: "Enum",
  9: "Variable-length",
  10: "Array",
}

function typeName(metadata: Metadata): string {
  const {
    type,
    size,
    signed,
    cset,
    array_type: array,
    vlen_type: vlen,
  } = metadata
  if (type === 0) return `${signed ? "Int" : "Uint"}${size * 8}`
  if (type === 1) return `Float${size * 8}`
  if (type === 3) return cset === 1 ? "UTF-8" : "ASCII"
  if (array) return `Array<${typeName(array)}>`
  if (vlen) return `Variable-length<${typeName(vlen)}>`
  return typeNames[type] ?? String(type)
}

function valueText(
  value: OutputData | null | undefined,
  nested = false
): string {
  if (value == null) return "null"
  if (typeof value === "string") return nested ? JSON.stringify(value) : value
  if (typeof value === "number" && Object.is(value, -0)) return "-0"
  if (value instanceof Reference) {
    return (
      "0x" +
      Array.from(value.ref_data, (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join("")
    )
  }
  if (Array.isArray(value) || ArrayBuffer.isView(value)) {
    const values: ArrayLike<OutputData> = value
    return `[${Array.from(values, (item) => valueText(item, true)).join(", ")}]`
  }
  return String(value)
}

function entryInfo(path: string, object: Entity | null): Entry {
  const name = path.slice(path.lastIndexOf("/") + 1)
  const kind =
    object instanceof Group
      ? "group"
      : object instanceof Dataset
        ? "dataset"
        : object instanceof Datatype
          ? "datatype"
          : "link"
  return { name, path, kind }
}

function hasArrayElements(metadata: Metadata): boolean {
  return Boolean(
    metadata.array_type ||
    (metadata.vlen_type && hasArrayElements(metadata.vlen_type)) ||
    metadata.compound_type?.members.some(hasArrayElements)
  )
}

function attributesOf(object: Group | Dataset | Datatype): Attribute[] {
  return Object.entries(object.attrs).map(([name, attribute]) => {
    const type = typeName(attribute.metadata)
    const elements =
      attribute.shape?.reduce((count, dimension) => count * dimension, 1) ?? 0
    if (
      hasArrayElements(attribute.metadata) ||
      elements > 4096 ||
      elements * attribute.metadata.size > 1024 * 1024
    ) {
      return { name, type, value: null }
    }
    try {
      return { name, type, value: valueText(attribute.value) }
    } catch {
      return { name, type, value: null }
    }
  })
}

function indexWithin(index: number | undefined, extent: number) {
  return Math.min(extent - 1, Math.max(0, Math.trunc(index || 0)))
}

function requireLocalSources(file: File, dataset: Dataset) {
  const pending = [dataset]
  const visited = new Set<string>()
  for (const source of pending) {
    if (visited.has(source.path)) continue
    visited.add(source.path)
    for (const { file_name, dset_name } of source.metadata.virtual_sources ??
      []) {
      if (file_name !== ".") throw new Error("The dataset uses another file")
      const target = file.get(dset_name)
      if (!(target instanceof Dataset))
        throw new Error("Missing virtual source")
      pending.push(target)
    }
  }
}

export function describeObject(file: File, path: string): ObjectInfo {
  const object = path === "/" ? file : file.get(path)
  const entry = entryInfo(path, object)
  const info: ObjectInfo = { entry, children: [], attributes: [] }
  if (object instanceof Group) {
    info.children = object.keys().map((name) => {
      const childPath = path === "/" ? `/${name}` : `${path}/${name}`
      return entryInfo(childPath, file.get(childPath))
    })
  }
  if (
    object instanceof Group ||
    object instanceof Dataset ||
    object instanceof Datatype
  ) {
    info.attributes = attributesOf(object)
  }
  if (object instanceof Dataset) info.shape = object.shape
  if (object instanceof Dataset || object instanceof Datatype)
    info.type = typeName(object.metadata)
  if (object instanceof ExternalLink)
    info.target = `${object.filename} · ${object.obj_path}`
  if (object instanceof BrokenSoftLink) info.target = object.target
  return info
}

export function readSlice(
  file: File,
  path: string,
  coordinates: Coordinates
): Slice {
  const object = file.get(path)
  if (!(object instanceof Dataset)) throw new Error("Not a dataset")
  if (hasArrayElements(object.metadata) || object.metadata.ref_type) {
    throw new Error("This dataset element type is unavailable")
  }
  requireLocalSources(file, object)
  const shape = object.shape
  const empty: Slice = { rows: [], fields: null, startRow: 0, startColumn: 0 }
  if (!shape || shape.includes(0)) return empty
  if (shape.length === 0) return { ...empty, rows: [[valueText(object.value)]] }

  const rowAxis = Math.max(0, shape.length - 2)
  const rowExtent = shape[rowAxis]!
  const columnExtent = shape.length > 1 ? shape.at(-1)! : 1
  const startRow = indexWithin(coordinates.row, rowExtent)
  const startColumn = indexWithin(coordinates.column, columnExtent)
  const rows = Math.min(ROWS, rowExtent - startRow)
  const columns = Math.min(COLUMNS, columnExtent - startColumn)
  const ranges = shape.slice(0, rowAxis).map((size, axis): [number, number] => {
    const first = indexWithin(coordinates.indices[axis], size)
    return [first, first + 1]
  })
  ranges.push([startRow, startRow + rows])
  if (shape.length > 1) ranges.push([startColumn, startColumn + columns])
  const raw = object.slice(ranges)
  if (raw === null) throw new Error("Slice is unavailable")
  const values: ArrayLike<OutputData> =
    Array.isArray(raw) || ArrayBuffer.isView(raw) ? raw : [raw]
  if (values.length !== rows * columns) throw new Error("Unexpected slice size")

  const members =
    shape.length === 1 ? object.metadata.compound_type?.members : undefined
  if (members) {
    return {
      fields: members.map(({ name }) => name),
      rows: Array.from(values, (record) =>
        (Array.isArray(record) ? record : [record]).map((value) =>
          valueText(value)
        )
      ),
      startRow,
      startColumn,
    }
  }
  return {
    fields: null,
    startRow,
    startColumn,
    rows: Array.from({ length: rows }, (_, row) =>
      Array.from({ length: columns }, (_, column) =>
        valueText(values[row * columns + column])
      )
    ),
  }
}

export const checkedRuntime = ready.then((module) => {
  // h5wasm's high-level readers ignore these status codes. Propagate read
  // failures so failed filters or unavailable data never look like valid values.
  const readData = module.get_dataset_data.bind(module)
  module.get_dataset_data = (...args) => {
    const status = readData(...args)
    if (status < 0) throw new Error("HDF5 dataset read failed")
    return status
  }
  const readAttribute = module.get_attribute_data.bind(module)
  module.get_attribute_data = (...args) => {
    const status = readAttribute(...args)
    if (status < 0) throw new Error("HDF5 attribute read failed")
    return status
  }
  return module
})

export async function openFile(file: globalThis.File) {
  const { FS: fs } = await checkedRuntime
  fs.mkdir(mountPoint)
  fs.mount(
    fs.filesystems.WORKERFS,
    { files: [new globalThis.File([file], mountName)] },
    mountPoint
  )
  const opened = new File(`${mountPoint}/${mountName}`, "r")
  if (opened.file_id < 0n) throw new Error("Could not open HDF5 file")
  return opened
}
