import {
  createFrameRenderer,
  readAnimation,
} from "./animation-conversion/frames"

export async function readApngPreview(
  buffer: ArrayBuffer,
  inspectFrame?: (context: OffscreenCanvasRenderingContext2D) => void
) {
  const animation = await readAnimation(buffer, "apng")
  const renderer = createFrameRenderer(animation)
  let poster: Blob | undefined
  let milliseconds = 0

  await renderer.visitFrames(async (context, frame, index) => {
    if (index === 0) {
      poster = await context.canvas.convertToBlob({ type: "image/png" })
    }
    milliseconds += frame.delay
    inspectFrame?.(context)
  })

  return {
    width: animation.width,
    height: animation.height,
    count: animation.count,
    plays: animation.plays,
    seconds: milliseconds / 1000,
    colorType: new Uint8Array(buffer)[25]!,
    poster: poster!,
  }
}
