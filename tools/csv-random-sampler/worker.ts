import { sampleCsv } from "./core/sample"
import type { SampleOptions, SampleOutcome } from "./core/sample"

export type Request = { source: File | string; options: SampleOptions }

self.onmessage = async ({
  data: { source, options },
}: MessageEvent<Request>) => {
  let outcome: SampleOutcome
  try {
    outcome =
      typeof source === "string"
        ? sampleCsv(source, options)
        : sampleCsv(
            new Uint8Array(await source.arrayBuffer()),
            options,
            source.name
          )
  } catch {
    outcome = { kind: "failed" }
  }
  self.postMessage(outcome)
}
