import { readChunkType } from "../png-chunks"

// Read stored dimensions before allocating a decoded bitmap. EXIF orientation
// can exchange width and height, so callers should use symmetric limits.
export function photoSize(data: ArrayBuffer, format: string) {
  const view = new DataView(data)
  if (format === "PNG")
    return { width: view.getUint32(16), height: view.getUint32(20) }
  if (format === "WEBP") {
    switch (readChunkType(view, 12)) {
      case "VP8X": {
        const uint24 = (at: number) =>
          view.getUint16(at, true) + view.getUint8(at + 2) * 65536
        return { width: 1 + uint24(24), height: 1 + uint24(27) }
      }
      case "VP8L": {
        const bits = view.getUint32(21, true)
        return {
          width: 1 + (bits & 0x3fff),
          height: 1 + ((bits >>> 14) & 0x3fff),
        }
      }
      case "VP8 ":
        return {
          width: view.getUint16(26, true) & 0x3fff,
          height: view.getUint16(28, true) & 0x3fff,
        }
    }
  }
  if (format === "JPEG") {
    let at = 2
    while (view.getUint8(at) === 0xff) {
      while (view.getUint8(at) === 0xff) at++
      const marker = view.getUint8(at++)
      const length = view.getUint16(at)
      if (length < 2 || marker === 0xda) break
      // Start of frame, excluding DHT, JPG and DAC markers.
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        ![0xc4, 0xc8, 0xcc].includes(marker)
      )
        return { width: view.getUint16(at + 5), height: view.getUint16(at + 3) }
      at += length
    }
  }
  throw new Error("Image dimensions unavailable")
}
