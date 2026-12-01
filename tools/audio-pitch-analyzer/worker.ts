import { analyzePitch } from "./core/contour"

self.onmessage = ({ data }: MessageEvent<Float32Array>) => {
  const result = analyzePitch(data)
  self.postMessage(result, { transfer: [result.pitches.buffer] })
}
