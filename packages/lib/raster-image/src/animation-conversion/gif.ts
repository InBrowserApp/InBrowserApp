import { decompressFrame, parseGIF } from "gifuct-js"
import type { DecodedAnimation } from "./types"

export function readGif(buffer: ArrayBuffer): DecodedAnimation {
  const gif = parseGIF(buffer)
  const { signature, version } = gif.header
  const { width, height } = gif.lsd
  // gifuct-js can split a graphic control extension from its image when
  // multiple comments intervene. Only the next graphic consumes it.
  type GifFrame = Parameters<typeof decompressFrame>[0]
  const frames: GifFrame[] = []
  let control: GifFrame["gce"] | undefined
  for (const block of gif.frames) {
    if ("gce" in block) control = block.gce
    if ("image" in block) {
      if (control) block.gce = control
      frames.push(block)
    }
    if ("image" in block || "text" in block) control = undefined
  }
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

  return {
    width,
    height,
    plays,
    count: frames.length,
    orientation: 1,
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
            storedDelay: (source.gce?.delay ?? 0) * 10,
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
