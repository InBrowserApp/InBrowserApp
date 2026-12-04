import { FloatType } from "three"
import { EXRLoader } from "three/addons/loaders/EXRLoader.js"
import { HDRLoader } from "three/addons/loaders/HDRLoader.js"

export type ImageInfo = {
  format: "OpenEXR" | "Radiance HDR"
  width: number
  height: number
}

export type Frame = {
  info: ImageInfo
  width: number
  height: number
  pixels: Uint8ClampedArray<ArrayBuffer>
}

export function openImage(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer)
  const isExr =
    bytes[0] === 0x76 &&
    bytes[1] === 0x2f &&
    bytes[2] === 0x31 &&
    bytes[3] === 0x01
  const signature = new TextDecoder().decode(bytes.subarray(0, 10))
  if (
    !isExr &&
    !signature.startsWith("#?RADIANCE") &&
    !signature.startsWith("#?RGBE")
  ) {
    throw new Error("Unsupported HDR image")
  }
  const loader = isExr ? new EXRLoader() : new HDRLoader()
  const decoded = loader.setDataType(FloatType).parse(buffer)
  if (
    !isExr &&
    !(
      "header" in decoded &&
      typeof decoded.header === "string" &&
      /^FORMAT=32-bit_rle_rgbe\r?$/m.test(decoded.header)
    )
  ) {
    throw new Error("Expected Radiance RGBE")
  }
  const { data, width, height } = decoded
  if (
    !width ||
    !height ||
    !(data instanceof Float32Array) ||
    data.length !== width * height * 4
  ) {
    throw new Error("Invalid HDR image dimensions")
  }
  const info: ImageInfo = {
    format: isExr ? "OpenEXR" : "Radiance HDR",
    width,
    height,
  }
  return { info, data, bottomUp: isExr }
}

export function preparePreview(
  image: ReturnType<typeof openImage>,
  maxEdge = 1800
) {
  const { width, height } = image.info
  const ratio = Math.min(1, maxEdge / Math.max(width, height))
  const previewWidth = Math.max(1, Math.round(width * ratio))
  const previewHeight = Math.max(1, Math.round(height * ratio))
  if (ratio === 1 && !image.bottomUp) {
    return { info: image.info, width, height, data: image.data }
  }

  const data = new Float32Array(previewWidth * previewHeight * 4)
  for (let y = 0; y < previewHeight; y++) {
    const row = Math.floor((y * height) / previewHeight)
    // EXRLoader orders rows for textures. Canvas reads from the top.
    const sourceY = image.bottomUp ? height - 1 - row : row
    for (let x = 0; x < previewWidth; x++) {
      const source =
        (sourceY * width + Math.floor((x * width) / previewWidth)) * 4
      const target = (y * previewWidth + x) * 4
      data[target] = image.data[source]!
      data[target + 1] = image.data[source + 1]!
      data[target + 2] = image.data[source + 2]!
      data[target + 3] = image.data[source + 3]!
    }
  }
  return { info: image.info, width: previewWidth, height: previewHeight, data }
}

function srgb(value: number) {
  const linear = Math.min(1, Math.max(0, value))
  return linear < 0.0031308
    ? 12.92 * linear
    : 1.055 * linear ** (1 / 2.4) - 0.055
}

export function renderPreview(
  image: ReturnType<typeof preparePreview>,
  exposure: number
): Frame {
  const { info, width, height, data } = image
  const pixels = new Uint8ClampedArray(data.length)
  const gain = 2 ** exposure
  // OpenEXR stores associated color. Draw it over the black preview backdrop.
  for (let i = 0; i < data.length; i += 4) {
    pixels[i] = srgb(data[i]! * gain) * 255
    pixels[i + 1] = srgb(data[i + 1]! * gain) * 255
    pixels[i + 2] = srgb(data[i + 2]! * gain) * 255
    pixels[i + 3] = 255
  }
  return { info, width, height, pixels }
}
