import { blurPixels } from "@tool/image-redactor/blur"

export function blurRows(
  source: ImageData,
  output: ImageData,
  top: number,
  radius: number
) {
  // Include neighboring rows so only the actual image edges are clamped.
  const stride = source.width * 4
  const start = Math.max(0, top - radius)
  const end = Math.min(source.height, top + output.height + radius)
  const input = source.data.subarray(start * stride, end * stride)
  const blurred = blurPixels(input, source.width, end - start, radius)
  const offset = (top - start) * stride
  output.data.set(blurred.subarray(offset, offset + output.data.length))
}
