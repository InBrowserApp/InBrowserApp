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
  // The UI only sniffs the header. The worker validates the complete file.
  const header = new Uint8Array(await file.slice(0, 4096).arrayBuffer())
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
  for (
    let offset = 16;
    offset + 4 <= Math.min(size, header.length);
    offset += 4
  ) {
    const brand = fourcc(offset)
    if (brand === "avif" || brand === "avis") return "avif"
  }
  return ["image/avif", "image/avif-sequence"].includes(file.type)
    ? "avif"
    : undefined
}
