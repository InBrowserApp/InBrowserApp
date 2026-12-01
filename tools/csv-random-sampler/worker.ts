import { sampleCsv } from "./core/sample"
import type { SampleOptions, SampleOutcome } from "./core/sample"

export type Request = { source: File | string; options: SampleOptions }

self.onmessage = async ({
  data: { source, options },
}: MessageEvent<Request>) => {
  let outcome: SampleOutcome
  try {
    outcome = sampleCsv(
      typeof source === "string" ? source : await source.text(),
      options
    )
  } catch {
    outcome = { kind: "failed" }
  }
  self.postMessage(outcome)
}
