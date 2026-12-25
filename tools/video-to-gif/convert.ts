import type { AnimationResult } from "@workspace/raster-image/animation-worker"
import {
  renderVideoClip,
  type ClipPlan,
} from "@workspace/raster-image/video-clip"
import type { EncodeCommand } from "./types"

async function request<T>(
  worker: Worker,
  command: EncodeCommand,
  signal: AbortSignal,
  transfer: Transferable[] = []
) {
  signal.throwIfAborted()
  const listeners = new AbortController()
  const options = { once: true, signal: listeners.signal }
  try {
    return await new Promise<T>((resolve, reject) => {
      worker.addEventListener(
        "message",
        (event) => resolve(event.data),
        options
      )
      worker.addEventListener("error", reject, options)
      signal.addEventListener("abort", () => reject(signal.reason), options)
      worker.postMessage(command, transfer)
    })
  } finally {
    listeners.abort()
  }
}

export async function convertVideo(
  url: string,
  plan: ClipPlan,
  signal: AbortSignal,
  onProgress: (done: number) => void
): Promise<AnimationResult> {
  const { width, height } = plan
  const worker = new Worker(new URL("./encode.worker.ts", import.meta.url), {
    type: "module",
  })
  try {
    await request(worker, { type: "start", width, height }, signal)
    const poster = await renderVideoClip(
      url,
      plan,
      signal,
      onProgress,
      async (context, delay) => {
        const { data: pixels } = context.getImageData(0, 0, width, height)
        await request(worker, { type: "frame", pixels, delay }, signal, [
          pixels.buffer,
        ])
      }
    )
    const animation = await request<Blob>(worker, { type: "finish" }, signal)
    return { animation, poster }
  } finally {
    worker.terminate()
  }
}
