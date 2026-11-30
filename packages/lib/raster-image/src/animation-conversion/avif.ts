import { openAvif } from "../avif/codec"
import type { DecodedAnimation } from "./types"
import type { Orientation } from "./orientation"

export async function readAvif(buffer: ArrayBuffer): Promise<DecodedAnimation> {
  const source = await openAvif(buffer)
  return {
    width: source.width,
    height: source.height,
    orientation: source.orientation as Orientation,
    // Known AVIF repeat counts are additional plays. An unspecified edit list
    // loops in common players, as does an explicitly infinite AVIF.
    plays: source.repeats < 0 ? 0 : source.repeats + 1,
    count: source.count,
    close: source.close,
    frames: {
      *[Symbol.iterator]() {
        for (let index = 0; index < source.count; index++) {
          const { delay, image } = source.next()
          yield {
            x: 0,
            y: 0,
            width: source.width,
            height: source.height,
            delay,
            blend: false,
            dispose: "keep",
            image: () => image,
          }
        }
      },
    },
  }
}
