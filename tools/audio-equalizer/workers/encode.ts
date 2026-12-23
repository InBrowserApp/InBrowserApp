import { exportWav } from "../core/eq"
self.onmessage = ({ data }: MessageEvent<Float32Array[]>) =>
  self.postMessage(exportWav(data))
