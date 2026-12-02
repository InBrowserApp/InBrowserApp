import type { SignatureImage } from "./types"

function canvasContext(width: number, height: number) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  return canvas.getContext("2d")!
}

export function signatureImage(
  context: CanvasRenderingContext2D
): SignatureImage | null {
  const { canvas } = context
  const { width, height } = canvas
  const { data } = context.getImageData(0, 0, width, height)
  let left = width
  let top = height
  let right = -1
  let bottom = -1
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!data[(y * width + x) * 4 + 3]) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }
  if (right < left) return null
  const cropped = canvasContext(right - left + 1, bottom - top + 1)
  cropped.drawImage(canvas, -left, -top)
  return {
    url: cropped.canvas.toDataURL(),
    aspect: cropped.canvas.width / cropped.canvas.height,
  }
}

export function typedSignature(name: string) {
  const context = canvasContext(1024, 240)
  context.font = "italic 112px cursive"
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.fillStyle = "#172033"
  context.fillText(name.trim(), 512, 120, 956)
  return signatureImage(context)
}

export async function uploadedSignature(file: File) {
  const bitmap = await createImageBitmap(file)
  try {
    // A signature this size stays sharp in print without exporting a full photo.
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
    const context = canvasContext(
      Math.max(1, Math.round(bitmap.width * scale)),
      Math.max(1, Math.round(bitmap.height * scale))
    )
    context.drawImage(bitmap, 0, 0, context.canvas.width, context.canvas.height)
    return signatureImage(context)
  } finally {
    bitmap.close()
  }
}
