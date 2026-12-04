export class BBox {
  readonly valid: boolean
  readonly w: number
  readonly h: number
  grow(amount: number): BBox
  static combine(boxes: Iterable<BBox>): BBox
}

type NativeLayer = {
  name: string
  visible: boolean
  bbox: BBox
  color: { to_css(): string }
}

export declare class Viewer<Design> {
  setup(): Promise<void>
  load(design: Design): Promise<void>
  readonly loaded: PromiseLike<boolean>
  readonly layers: {
    by_name(name: string): NativeLayer | undefined
    in_order(): Iterable<NativeLayer>
  }
  readonly viewport: {
    camera: { bbox: BBox; zoom: number; center: { x: number; y: number } }
  }
  draw(): void
  zoom_to_page(): void
  dispose(): void
}

export class KicadPCB {
  constructor(filename: string, text: string)
  readonly layers: { canonical_name: string; user_name?: string }[]
}

export class KicadSch {
  constructor(filename: string, text: string)
}

export class BoardViewer extends Viewer<KicadPCB> {
  constructor(canvas: HTMLCanvasElement, interactive: boolean, colors: object)
}

export class SchematicViewer extends Viewer<KicadSch> {
  constructor(canvas: HTMLCanvasElement, interactive: boolean, colors: object)
}

export const theme: { board: object; schematic: object }
