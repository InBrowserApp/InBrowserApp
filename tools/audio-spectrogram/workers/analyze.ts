import { analyzeSpectrogram } from "../core/spectrogram"

self.onmessage = ({ data }: MessageEvent<Float32Array[]>) => {
  const result = analyzeSpectrogram(data)
  self.postMessage(result, { transfer: [result.levels.buffer] })
}
