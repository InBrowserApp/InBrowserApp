import {
  DitherMethod,
  ImageMagick,
  MagickFormat,
  QuantizeSettings,
  type IMagickImage,
  type IMagickImageCollection,
} from "@imagemagick/magick-wasm"

export type Mode = "lossless" | "balanced" | "smaller"
const colors = { balanced: 128, smaller: 64 }

function alphaSignature(frame: IMagickImage) {
  const alpha = frame.getPixels((pixels) =>
    pixels.toByteArray(0, 0, frame.width, frame.height, "A")
  )
  if (!alpha) throw new Error("Could not read GIF transparency")
  let hash = 2166136261
  for (const value of alpha) hash = Math.imul(hash ^ value, 16777619)
  return hash
}

function playback(images: IMagickImageCollection, mode: Mode) {
  return JSON.stringify(
    images.map((frame) => {
      const page = frame.page
      return [
        frame.width,
        frame.height,
        page.width,
        page.height,
        page.x,
        page.y,
        frame.animationDelay,
        frame.animationTicksPerSecond,
        frame.animationIterations,
        // A partial GIF frame can rely on the transparency declaration to fill
        // the uncovered canvas even without transparent pixels in its own patch.
        page.width * page.height > frame.width * frame.height && frame.hasAlpha,
        mode === "lossless" ? frame.signature : alphaSignature(frame),
      ]
    })
  )
}

export function compressGif(
  input: Uint8Array,
  mode: Mode
): Uint8Array<ArrayBuffer> | null {
  const { reference, encoded } = ImageMagick.readCollection(
    input,
    MagickFormat.Gif,
    (images) => {
      if (images.length > 1) images.coalesce()
      const reference = playback(images, mode)
      if (mode !== "lossless") {
        const settings = new QuantizeSettings()
        settings.colors = colors[mode]
        settings.ditherMethod = DitherMethod.No
        images.quantize(settings)
      }
      if (images.length > 1) images.optimize()
      const encoded = images.write(
        MagickFormat.Gif,
        (data) => new Uint8Array(data)
      )
      return { reference, encoded }
    }
  )

  if (encoded.byteLength >= input.byteLength) return null
  const verified = ImageMagick.readCollection(
    encoded,
    MagickFormat.Gif,
    (images) => {
      if (images.length > 1) images.coalesce()
      return playback(images, mode) === reference
    }
  )
  return verified ? encoded : null
}
