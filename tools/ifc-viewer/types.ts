export type Geometry = { vertices: Float32Array; indices: Uint32Array }

export type Placement = {
  elementId: number
  geometryId: number
  transform: number[]
  color: readonly [number, number, number, number]
}

export type Model = {
  schema: string
  geometries: Map<number, Geometry>
  placements: Placement[]
}

export type ElementInfo = {
  type: string
  name?: string
  globalId?: string
  sets: PropertyGroup[]
}

export type PropertyGroup = {
  name: string
  values: { name: string; value: string }[]
}

export type WorkerRequest =
  | { type: "open"; file: File }
  | { type: "inspect"; id: number }

export type WorkerResponse =
  | { type: "model"; model: Model }
  | { type: "invalid" }
  | { type: "element"; id: number; info: ElementInfo }
  | { type: "propertyError"; id: number }
