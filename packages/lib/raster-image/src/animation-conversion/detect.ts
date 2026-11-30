import type { AnimationFormat } from "./types"

export const animationFormats = [
  "avif",
  "gif",
  "apng",
  "webp",
] as const satisfies readonly AnimationFormat[]

export async function detectAnimationFormat(
  file: Blob
): Promise<AnimationFormat | undefined> {
  const header = new Uint8Array(await file.slice(0, 32).arrayBuffer())
  const fourcc = (offset: number) =>
    String.fromCharCode(...header.subarray(offset, offset + 4))
  const signature = String.fromCharCode(...header.subarray(0, 6))
  if (signature === "GIF89a" || signature === "GIF87a") return "gif"
  if (
    [137, 80, 78, 71, 13, 10, 26, 10].every(
      (byte, index) => header[index] === byte
    )
  )
    return "apng"
  if (fourcc(0) === "RIFF" && fourcc(8) === "WEBP") return "webp"
  if (fourcc(4) !== "ftyp" || header.length < 16) return
  const size = new DataView(header.buffer).getUint32(0)
  if (size < 16 || size > file.size || size % 4) return
  if (["avif", "avis"].includes(fourcc(8))) return "avif"
  // AVIF can also be declared as a compatible brand, after the minor version.
  const brands = new Uint8Array(await file.slice(16, size).arrayBuffer())
  for (let offset = 0; offset < brands.length; offset += 4) {
    const brand = String.fromCharCode(...brands.subarray(offset, offset + 4))
    if (brand === "avif" || brand === "avis") return "avif"
  }
  return undefined
}
