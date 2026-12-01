export type CadDrawing = {
  artwork: Blob
  viewBox: [number, number, number, number]
  vertices: Float64Array
  millimetersPerUnit?: number
}

export type DrawingResult =
  | { kind: "ready"; drawing: CadDrawing }
  | { kind: "binary" | "empty" }

export function createDrawingWorker() {
  return new Worker(new URL("./drawing.worker.ts", import.meta.url), {
    type: "module",
  })
}
