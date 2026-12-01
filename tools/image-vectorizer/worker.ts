import init, { to_svg } from "vtracer-wasm"
import wasmUrl from "vtracer-wasm/vtracer.wasm?url"
import {
  finishTrace,
  preparePixels,
  traceConfig,
  type TraceRequest,
  type TraceResponse,
} from "./core/trace"

self.onmessage = async ({ data }: MessageEvent<TraceRequest>) => {
  try {
    const { pixels, options, original } = data
    const sample = preparePixels(pixels, options)
    if (!sample) {
      self.postMessage({ svg: null } satisfies TraceResponse)
      return
    }
    await init({ module_or_path: wasmUrl })
    const svg = to_svg(
      sample.rgba,
      sample.width,
      sample.height,
      traceConfig(options)
    )
    self.postMessage({
      svg: finishTrace(svg, sample, original),
    } satisfies TraceResponse)
  } catch {
    self.postMessage({ failed: true } satisfies TraceResponse)
  }
}
