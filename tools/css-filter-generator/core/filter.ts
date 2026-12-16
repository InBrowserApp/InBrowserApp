import {
  loadStillPhotoSource,
  canvasBlob,
} from "@workspace/raster-image/browser-canvas"

export const controls = [
  ["brightness", 200, "%"],
  ["contrast", 200, "%"],
  ["saturate", 300, "%"],
  ["hue-rotate", 360, "deg"],
  ["grayscale", 100, "%"],
  ["sepia", 100, "%"],
  ["invert", 100, "%"],
  ["opacity", 100, "%"],
  ["blur", 20, "px"],
] as const

export const neutral = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  "hue-rotate": 0,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  opacity: 100,
  blur: 0,
}

export function compose(settings: typeof neutral) {
  return (
    controls
      .filter(([key]) => settings[key] !== neutral[key])
      .map(([key, , unit]) => `${key}(${settings[key]}${unit})`)
      .join(" ") || "none"
  )
}

export async function thumbnail(file: File) {
  const source = await loadStillPhotoSource(file)
  try {
    const scale = Math.min(1, 1200 / Math.max(source.width, source.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas unavailable")
    ctx.drawImage(source.image, 0, 0, canvas.width, canvas.height)
    const blob = await canvasBlob(canvas, "image/png", 1)
    if (!blob) throw new Error("Preview unavailable")
    return blob
  } finally {
    source.cleanup?.()
  }
}
