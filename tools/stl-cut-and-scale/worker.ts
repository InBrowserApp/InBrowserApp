import { exampleFile } from "@workspace/ui/model-viewer-loader"

export function createWorker() {
  return new Worker(new URL("./stl.worker.ts", import.meta.url), {
    type: "module",
  })
}

export function example() {
  return exampleFile("stl")
}
