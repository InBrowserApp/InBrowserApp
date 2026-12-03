import {
  CompressionMethod,
  ImageMagick,
  MagickFormat,
  MagickImageCollection,
  MagickReadSettings,
  type IMagickImageCollection,
} from "@imagemagick/magick-wasm"
import { detectImage } from "@workspace/raster-image/detect"
import { declaredItems } from "@workspace/raster-image/item-count"
import { zipSync } from "fflate"

const settings = new MagickReadSettings({ format: MagickFormat.Tiff })

export function inspectTiff(bytes: Uint8Array) {
  if (detectImage(bytes).format !== "TIFF") throw new Error("invalid")
  const count = declaredItems(bytes, "TIFF")
  const images = MagickImageCollection.create()
  try {
    images.ping(bytes, settings)
    if (
      images.length === 0 ||
      images.length !== count ||
      images.some((page) => page.depth > 8)
    ) {
      throw new Error("invalid")
    }
    return images.length
  } finally {
    images.dispose()
  }
}

function writeTiff(images: IMagickImageCollection) {
  for (const image of images) image.settings.compression = CompressionMethod.LZW
  return images.write(MagickFormat.Tiff, (bytes) => Uint8Array.from(bytes))
}

function readPages<T>(
  bytes: Uint8Array,
  first: number,
  count: number,
  usePages: (images: IMagickImageCollection) => T
): T {
  const window = new MagickReadSettings({
    format: MagickFormat.Tiff,
    frameIndex: first,
    frameCount: count,
  })
  return ImageMagick.readCollection(bytes, window, (images) => {
    if (images.length !== count) throw new Error("invalid")
    return usePages(images)
  })
}

export async function mergeTiffs(files: File[]) {
  const output = MagickImageCollection.create()
  try {
    for (const file of files) {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const count = inspectTiff(bytes)
      readPages(bytes, 0, count, (images) => {
        while (images.length) output.push(images.shift()!)
      })
    }
    return new Blob([writeTiff(output)], { type: "image/tiff" })
  } finally {
    output.dispose()
  }
}

export async function exportPages(
  file: File,
  indices: number[],
  separate: boolean
) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const count = inspectTiff(bytes)
  if (indices.some((index) => index >= count)) throw new Error("invalid")

  if (separate) {
    const parts: Record<string, Uint8Array> = {}
    for (const index of indices) {
      const number = String(index + 1).padStart(String(count).length, "0")
      parts[`page-${number}.tif`] = readPages(bytes, index, 1, writeTiff)
    }
    return new Blob([Uint8Array.from(zipSync(parts, { level: 0 }))], {
      type: "application/zip",
    })
  }

  const output = MagickImageCollection.create()
  try {
    let start = 0
    while (start < indices.length) {
      let end = start + 1
      while (indices[end] === indices[end - 1]! + 1) end++
      readPages(bytes, indices[start]!, end - start, (images) => {
        while (images.length) output.push(images.shift()!)
      })
      start = end
    }
    return new Blob([writeTiff(output)], { type: "image/tiff" })
  } finally {
    output.dispose()
  }
}
