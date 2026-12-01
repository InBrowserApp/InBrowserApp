import { Zip, ZipPassThrough } from "fflate"
import { applyDpi } from "./core/density"
import type { ImageDetails } from "./core/types"

export type ImageFile = { file: File; details: ImageDetails }

export function dpiFileName({ file, details }: ImageFile, dpi: number) {
  const base = file.name.replace(/\.[^.]+$/, "") || "image"
  const extension = details.type === "image/png" ? "png" : "jpg"
  return `${base}-${dpi}dpi.${extension}`
}

export async function editImage({ file, details }: ImageFile, dpi: number) {
  return applyDpi(await file.arrayBuffer(), details.type, dpi)
}

export async function zipImages(images: ImageFile[], dpi: number) {
  if (images.length > 0xffff) throw new Error("ZIP entry limit exceeded")
  const parts: BlobPart[] = []
  const names = new Set<string>()
  let size = 0
  const archive = new Zip((error, data) => {
    if (error) throw error
    size += data.byteLength
    if (size > 0xffff_ffff) throw new Error("ZIP size limit exceeded")
    parts.push(data)
  })
  for (const image of images) {
    const filename = dpiFileName(image, dpi)
    let unique = filename
    let copy = 2
    while (names.has(unique)) {
      unique = filename.replace(/(\.[^.]+)$/, `-${copy++}$1`)
    }
    names.add(unique)
    const entry = new ZipPassThrough(unique)
    archive.add(entry)
    entry.push(
      new Uint8Array(await (await editImage(image, dpi)).arrayBuffer()),
      true
    )
  }
  archive.end()
  return new Blob(parts, { type: "application/zip" })
}
