import {
  EmptyTopology,
  readSource,
  toGeoJson,
  toTopoJson,
  type Conversion,
} from "./convert"
import { example, exampleName } from "./example"
import type { Topology } from "topojson-specification"

export type Request =
  | { kind: "open"; file: File | "example" }
  | { kind: "select"; index: number | null }

export type Reply =
  | { kind: "objects"; names: string[] }
  | { kind: "converted"; index: number | null; result: Conversion }
  | { kind: "error"; index: number | null; error: "invalid" | "empty" }

let input: Topology | undefined
let stem = ""

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const index = data.kind === "select" ? data.index : null
  try {
    if (data.kind === "open") {
      const name = data.file === "example" ? exampleName : data.file.name
      stem = name.replace(/\.(?:topojson|geojson|json)$/i, "") || "features"
      const source = readSource(
        data.file === "example" ? example : await data.file.text()
      )
      if (source.kind === "geojson") {
        self.postMessage({
          kind: "converted",
          index,
          result: toTopoJson(source.value, stem),
        } satisfies Reply)
        return
      }
      input = source.value
      self.postMessage({
        kind: "objects",
        names: Object.keys(input.objects),
      } satisfies Reply)
    }
    const result = toGeoJson(input!, stem, index ?? undefined)
    self.postMessage({ kind: "converted", index, result } satisfies Reply)
  } catch (error) {
    self.postMessage({
      kind: "error",
      index,
      error: error instanceof EmptyTopology ? "empty" : "invalid",
    } satisfies Reply)
  }
}
