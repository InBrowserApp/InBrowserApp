import { warpPerspective } from "./core/perspective"
import type { WarpRequest } from "./render"

self.onmessage = ({ data }: MessageEvent<WarpRequest>) => {
  const { input, quad, size } = data
  const result = warpPerspective(input, quad, size)
  self.postMessage(result, { transfer: [result.data.buffer] })
}
