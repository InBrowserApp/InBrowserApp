export type BufferRange = {
  buffer: number
  byteLength: number
  byteOffset?: number
}
export type BufferView = BufferRange & {
  byteStride?: number
  extensions?: Record<string, unknown>
}

type Accessor = {
  bufferView?: number
  byteOffset?: number
  componentType: number
  type: string
  count: number
  sparse?: unknown
}

type Primitive = {
  attributes: Record<string, number>
  indices?: number
  targets?: Record<string, number>[]
}

export type GlbDocument = {
  asset?: { version?: string }
  buffers?: Array<{
    byteLength: number
    uri?: string
    extensions?: Record<string, unknown>
  }>
  bufferViews?: BufferView[]
  accessors?: Accessor[]
  images?: Array<{ bufferView?: number; mimeType?: string; uri?: string }>
  textures?: Array<{ source?: number; extensions?: Record<string, unknown> }>
  materials?: Record<string, unknown>[]
  meshes?: Array<{ primitives?: Primitive[] }>
  extensionsUsed?: string[]
  extensionsRequired?: string[]
}

export type Settings = {
  geometry: boolean
  textures: boolean
  quality: number
  maxSize: number
}
export type CompressionResult =
  | {
      kind: "ready"
      blob: Blob
      geometry: number
      textures: number
      extensions: string[]
    }
  | { kind: "unchanged" | "invalid" | "external" | "unmapped" }
