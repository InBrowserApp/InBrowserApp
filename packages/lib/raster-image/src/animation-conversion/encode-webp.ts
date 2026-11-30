import {
  encodePngFramesWithImg2Webp,
  type PngAnimationFrame,
} from "../img2webp-encoder"
import { webpAnimationBlob } from "../webp-container"

const maxDelay = 0xff_ffff

export function webpEncoder(width: number, height: number, plays: number) {
  const frames: PngAnimationFrame[] = []
  return {
    async addFrame(
      context: OffscreenCanvasRenderingContext2D,
      duration: number
    ) {
      const png = await context.canvas.convertToBlob()
      const data = new Uint8Array(await png.arrayBuffer())
      let delay = Math.max(1, Math.round(duration))
      while (delay > maxDelay) {
        frames.push({ data, duration: maxDelay })
        delay -= maxDelay
      }
      frames.push({ data, duration: delay })
    },
    async finish() {
      const durations = frames.map(({ duration }) => duration)
      // img2webp tracks cumulative frame offsets in a signed int.
      if (
        durations.reduce((total, duration) => total + duration, 0) >=
        0x7fff_ffff
      ) {
        throw new Error("failed")
      }
      const bytes = await encodePngFramesWithImg2Webp(frames, plays)
      return webpAnimationBlob(bytes, width, height, durations, plays)
    },
  }
}
