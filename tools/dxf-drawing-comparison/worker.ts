import type { Comparison } from "./core/compare"

export type Side = "before" | "after"
export type ComparisonRequest = Record<Side, File> & { lang: string }
export type ComparisonResponse =
  | { kind: "ready"; result: Comparison }
  | { kind: "rejected"; side: Side; reason: "binary" | "failed" }
  | { kind: "empty" | "compareFailed" }

export function createComparisonWorker() {
  return new Worker(new URL("./comparison.worker.ts", import.meta.url), {
    type: "module",
  })
}
