import { envelope } from "./core/wave"

self.onmessage = ({ data }: MessageEvent<Float32Array[]>) =>
  self.postMessage(envelope(data))
