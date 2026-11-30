import type { VectorDrawing } from "./vector"

export type DrawingResult =
  | { kind: "ready"; drawing: VectorDrawing }
  | { kind: "binary" | "empty" }

export function createVectorDrawingWorker() {
  return new Worker(new URL("./vector.worker.ts", import.meta.url), {
    type: "module",
  })
}
