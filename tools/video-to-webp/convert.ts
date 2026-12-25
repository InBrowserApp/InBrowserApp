import {
  renderVideoClip,
  type ClipPlan,
} from "@workspace/raster-image/video-clip"
import {
  assembleWebp,
  webpFrameData,
} from "@workspace/raster-image/webp-container"

function encode(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob?.type === "image/webp") resolve(blob)
        else reject(new Error("WebP encoding unavailable"))
      },
      "image/webp",
      0.82
    )
  })
}

export async function convertVideo(
  url: string,
  plan: ClipPlan,
  signal: AbortSignal,
  onProgress: (done: number) => void
) {
  const frames: { duration: number; image: Uint8Array<ArrayBuffer> }[] = []
  const poster = await renderVideoClip(
    url,
    plan,
    signal,
    onProgress,
    async (context, duration) => {
      const blob = await encode(context.canvas)
      signal.throwIfAborted()
      frames.push({ duration, image: webpFrameData(await blob.arrayBuffer()) })
    }
  )
  return { poster, animation: assembleWebp(plan.width, plan.height, 0, frames) }
}
