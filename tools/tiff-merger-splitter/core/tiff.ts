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

export async function mergeTiffs(files: File[]) {
  const output = MagickImageCollection.create()
  try {
    for (const file of files) {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const count = inspectTiff(bytes)
      ImageMagick.readCollection(bytes, settings, (images) => {
        if (images.length !== count) throw new Error("invalid")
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
  return ImageMagick.readCollection(bytes, settings, (images) => {
    if (images.length !== count || indices.some((index) => index >= count))
      throw new Error("invalid")

    const selected = MagickImageCollection.create()
    try {
      const keep = new Set(indices)
      for (let index = 0; images.length; index++) {
        const page = images.shift()!
        if (keep.has(index)) selected.push(page)
        else page.dispose()
      }
      if (!separate)
        return new Blob([writeTiff(selected)], { type: "image/tiff" })
      const parts: Record<string, Uint8Array> = {}
      for (const [position, page] of selected.entries()) {
        page.settings.compression = CompressionMethod.LZW
        const number = String(indices[position]! + 1).padStart(
          String(count).length,
          "0"
        )
        parts[`page-${number}.tif`] = page.write(MagickFormat.Tiff, (data) =>
          Uint8Array.from(data)
        )
      }
      return new Blob([Uint8Array.from(zipSync(parts, { level: 0 }))], {
        type: "application/zip",
      })
    } finally {
      selected.dispose()
    }
  })
}
