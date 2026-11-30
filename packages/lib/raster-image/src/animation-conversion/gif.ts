import { decompressFrame, parseGIF } from "gifuct-js"
import type { DecodedAnimation } from "./types"

export function readGif(buffer: ArrayBuffer): DecodedAnimation {
  const gif = parseGIF(buffer)
  const { signature, version } = gif.header
  const { width, height, backgroundColorIndex } = gif.lsd
  const frames = gif.frames.filter((frame) => "image" in frame)
  if (
    signature !== "GIF" ||
    !["87a", "89a"].includes(version) ||
    !width ||
    !height ||
    frames.length < 2
  ) {
    throw new Error("invalid")
  }

  const loopBlock = gif.frames.find(
    (block) =>
      "application" in block &&
      ["NETSCAPE2.0", "ANIMEXTS1.0"].includes(block.application.id) &&
      block.application.blocks[0] === 1 &&
      block.application.blocks.length >= 3
  )
  const blocks =
    loopBlock && "application" in loopBlock
      ? loopBlock.application.blocks
      : undefined
  const repeats = blocks ? blocks[1]! + blocks[2]! * 256 : undefined
  const plays = repeats === 0 ? 0 : (repeats ?? 0) + 1

  const color = gif.gct?.[backgroundColorIndex]
  const background =
    color && !frames.some((frame) => frame.gce?.extras.transparentColorGiven)
      ? `rgb(${color.join(",")})`
      : undefined

  return {
    width,
    height,
    plays,
    count: frames.length,
    orientation: 1,
    background,
    frames: {
      *[Symbol.iterator]() {
        for (const source of frames) {
          const {
            top: y,
            left: x,
            width: w,
            height: h,
          } = source.image.descriptor
          if (!w || !h || x + w > width || y + h > height)
            throw new Error("invalid")
          const { patch, delay, disposalType } = decompressFrame(
            source,
            gif.gct,
            true
          )
          const image = new ImageData(new Uint8ClampedArray(patch), w, h)
          yield {
            x,
            y,
            width: w,
            height: h,
            delay: delay ?? 100,
            blend: true,
            dispose:
              disposalType === 3
                ? "previous"
                : disposalType === 2
                  ? "background"
                  : "keep",
            image: () => image,
          }
        }
      },
    },
  }
}
