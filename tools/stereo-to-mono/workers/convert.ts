import { encodeMono } from "../core/mono"
import type { Mode } from "../core/mono"

type Channels = {
  left: Float32Array<ArrayBuffer>
  right: Float32Array<ArrayBuffer>
  sampleRate: number
}

export type Request = { mode: Mode; channels?: Channels }
export type Response = { mode: Mode; wav: ArrayBuffer | null }

let channels: Channels

self.onmessage = ({ data }: MessageEvent<Request>) => {
  if (data.channels) channels = data.channels
  const { mode } = data
  let wav: ArrayBuffer | null = null
  try {
    wav = encodeMono(channels.left, channels.right, channels.sampleRate, mode)
  } catch {
    // A worker can stay available for a different mix mode after an export error.
  }
  const response: Response = { mode, wav }
  self.postMessage(response, { transfer: wav ? [wav] : [] })
}
