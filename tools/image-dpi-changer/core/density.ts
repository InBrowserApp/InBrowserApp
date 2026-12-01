import { changeJpeg, jpegDetails } from "./jpeg"
import { changePng, pngDetails } from "./png"
import type { ImageDetails } from "./types"

export const MAX_DPI = 65535
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10]

export function readDetails(data: ArrayBuffer): ImageDetails {
  const bytes = new Uint8Array(data)
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return jpegDetails(data)
  if (PNG_SIGNATURE.every((byte, index) => bytes[index] === byte))
    return pngDetails(data)
  throw new Error("Unsupported image format")
}

export function applyDpi(
  data: ArrayBuffer,
  type: ImageDetails["type"],
  ppi: number
) {
  return type === "image/jpeg" ? changeJpeg(data, ppi) : changePng(data, ppi)
}
