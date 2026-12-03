declare module "dxf-viewer/src/ColorTransform.js" {
  export function TransformColor(
    color: number,
    clearColor: number,
    colorCorrection: boolean,
    blackWhiteInversion: boolean
  ): number
}

declare module "dxf-viewer/src/DxfWorker.js" {
  export class DxfWorker {
    constructor(worker: null)
    Load(
      url: string,
      fonts: string[],
      options: {
        fileEncoding: string
        retainParsedDxf: true
        sceneOptions: { suppressPaperSpace: true; arcTessellationAngle: number }
      }
    ): Promise<{
      scene: unknown
      dxf: { header?: Record<string, unknown> }
    }>
  }
}

declare module "dxf-viewer/src/SceneReader.js" {
  export class SceneReader {
    constructor(scene: unknown)
    GetOrigin(): { x: number; y: number }
    GetLayers(): Iterable<{
      name: string
      displayName: string
      visible?: boolean
      color: number
    }>
    ReadPrimitives(): Iterable<Primitive>
  }
  export type Primitive = {
    type: "POINT" | "POLYLINE" | "TRIANGLE"
    layer: string | null
    color: number
    vertices: [number, number][]
  }
}

declare module "dxf-viewer/src/DxfFetcher.js" {
  export type Entity = {
    type: string
    name?: string
    layer?: string
    hidden?: boolean
    inPaperSpace?: boolean
    vertices?: { z?: number }[]
    extrusionDirection?: { x?: number; y?: number }
  }
  export type DxfDocument = {
    header?: Record<string, unknown>
    entities: Entity[]
    blocks?: Record<string, { entities?: Entity[] }>
    tables?: {
      layer?: {
        layers?: Record<string, { visible?: boolean; frozen?: boolean }>
      }
    }
  }

  export class DxfFetcher {
    constructor(url: string, encoding: string)
    Fetch(): Promise<DxfDocument>
  }
}

declare module "dxf-viewer/src/DxfScene.js" {
  import type { DxfDocument } from "dxf-viewer/src/DxfFetcher.js"

  export class DxfScene {
    constructor(options: {
      sceneOptions: {
        suppressPaperSpace: boolean
        arcTessellationAngle: number
      }
    })
    scene: unknown
    numEntitiesSkipped: number
    Build(dxf: DxfDocument, fonts: (() => Promise<unknown>)[]): Promise<void>
  }
}
