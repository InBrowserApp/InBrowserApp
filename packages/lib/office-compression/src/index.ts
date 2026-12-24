export type { Format, Preset, Update } from "./types"

export function createOfficeWorker() {
  return new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
}
