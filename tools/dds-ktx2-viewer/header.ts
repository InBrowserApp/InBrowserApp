const ktxIdentifier = [
  0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a,
]
const ktxOrientationKey = "KTXorientation\0"
const ddsBlocks = { DXT1: 8, DXT3: 16, DXT5: 16 } as const
type DdsEncoding = keyof typeof ddsBlocks | "BGRA8"
type KtxEncoding = "ETC1S" | "UASTC" | "RGBA8"

export type TextureHeader = {
  width: number
  height: number
  flipX: boolean
  flipY: boolean
  premultiplied: boolean
} & (
  | { format: "DDS"; encoding: DdsEncoding }
  | { format: "KTX2"; encoding: KtxEncoding }
)

export class TextureError extends Error {
  constructor(
    readonly reason: "invalid" | "unsupported" | "tooLarge" | "renderError"
  ) {
    super(reason)
  }
}

export function readTextureHeader(
  bytes: ArrayBuffer,
  maxSize: number
): TextureHeader {
  const view = new DataView(bytes)
  const uint = (offset: number) => view.getUint32(offset, true)
  const dimensions = (width: number, height: number) => {
    if (!width || !height) throw new TextureError("invalid")
    if (width > maxSize || height > maxSize) throw new TextureError("tooLarge")
    return { width, height }
  }

  if (view.byteLength >= 128 && uint(0) === 0x20534444) {
    if (uint(4) !== 124 || uint(76) !== 32) throw new TextureError("invalid")
    if (uint(24) > 1 || uint(112) & 0x200200) {
      throw new TextureError("unsupported")
    }
    const size = dimensions(uint(16), uint(12))
    const code = String.fromCharCode(...new Uint8Array(bytes, 84, 4))
    let encoding: DdsEncoding
    let length: number
    if (code === "DXT1" || code === "DXT3" || code === "DXT5") {
      encoding = code
      length =
        Math.ceil(size.width / 4) * Math.ceil(size.height / 4) * ddsBlocks[code]
    } else if (
      !(uint(80) & 4) &&
      uint(88) === 32 &&
      uint(92) === 0xff0000 &&
      uint(96) === 0xff00 &&
      uint(100) === 0xff &&
      uint(104) === 0xff000000
    ) {
      encoding = "BGRA8"
      length = size.width * size.height * 4
    } else {
      throw new TextureError("unsupported")
    }
    if (128 + length > bytes.byteLength) throw new TextureError("invalid")
    return {
      ...size,
      format: "DDS",
      encoding,
      flipX: false,
      flipY: true,
      premultiplied: false,
    }
  }

  if (
    view.byteLength >= 80 &&
    ktxIdentifier.every((byte, index) => view.getUint8(index) === byte)
  ) {
    if (!uint(24) || uint(28) || uint(32) || uint(36) !== 1) {
      throw new TextureError("unsupported")
    }
    const size = dimensions(uint(20), uint(24))
    const dfdOffset = uint(48)
    if (uint(52) < 28 || dfdOffset + uint(52) > bytes.byteLength) {
      throw new TextureError("invalid")
    }
    const model = view.getUint8(dfdOffset + 12)
    const vkFormat = uint(12)
    const encoding =
      vkFormat === 0 && model === 163
        ? "ETC1S"
        : vkFormat === 0 && model === 166
          ? "UASTC"
          : vkFormat === 37 || vkFormat === 43
            ? "RGBA8"
            : null
    if (!encoding) throw new TextureError("unsupported")
    return {
      ...size,
      format: "KTX2",
      encoding,
      premultiplied: (view.getUint8(dfdOffset + 15) & 1) !== 0,
      ...readKtxOrientation(view, uint(56), uint(60)),
    }
  }

  throw new TextureError("invalid")
}

function readKtxOrientation(view: DataView, start: number, length: number) {
  const end = start + length
  if (end > view.byteLength) throw new TextureError("invalid")
  for (let offset = start; offset + 4 <= end;) {
    const entryLength = view.getUint32(offset, true)
    offset += 4
    if (offset + entryLength > end) throw new TextureError("invalid")
    if (
      entryLength >= ktxOrientationKey.length + 2 &&
      Array.from(ktxOrientationKey).every(
        (letter, index) =>
          view.getUint8(offset + index) === letter.charCodeAt(0)
      )
    ) {
      const value = offset + ktxOrientationKey.length
      return {
        flipX: view.getUint8(value) === 108,
        flipY: view.getUint8(value + 1) !== 117,
      }
    }
    offset += Math.ceil(entryLength / 4) * 4
  }
  // A missing KTXorientation entry means rightward columns and downward rows.
  return { flipX: false, flipY: true }
}
