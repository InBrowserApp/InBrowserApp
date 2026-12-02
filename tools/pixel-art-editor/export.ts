import type { Project } from "./project"

export const SCALES = [1, 2, 4, 8] as const
export type ExportKind = "framePng" | "spriteSheet" | "gif" | "apng"

export function framePixels(project: Project, cells: number[], scale: number) {
  const width = project.width * scale
  const rgba = new Uint8ClampedArray(width * project.height * scale * 4)
  const colors = project.palette.map((hex) => Number.parseInt(hex.slice(1), 16))
  for (let y = 0; y < project.height; y++) {
    for (let x = 0; x < project.width; x++) {
      const color = cells[y * project.width + x]!
      if (color === 0) continue
      const rgb = colors[color - 1]!
      for (let sy = 0; sy < scale; sy++) {
        for (let sx = 0; sx < scale; sx++) {
          const offset = ((y * scale + sy) * width + x * scale + sx) * 4
          rgba[offset] = rgb >> 16
          rgba[offset + 1] = (rgb >> 8) & 255
          rgba[offset + 2] = rgb & 255
          rgba[offset + 3] = 255
        }
      }
    }
  }
  return rgba
}

async function png(
  project: Project,
  scale: number,
  active: number,
  sheet: boolean
) {
  const { canvasBlob } = await import("@workspace/raster-image/browser-canvas")
  const canvas = document.createElement("canvas")
  const frames = sheet ? project.frames : [project.frames[active]!]
  const columns = Math.min(8, frames.length)
  const width = project.width * scale
  const height = project.height * scale
  canvas.width = width * columns
  canvas.height = height * Math.ceil(frames.length / columns)
  const context = canvas.getContext("2d")!
  frames.forEach(({ cells }, index) => {
    const data = new ImageData(
      framePixels(project, cells, scale),
      width,
      height
    )
    context.putImageData(
      data,
      (index % columns) * width,
      Math.floor(index / columns) * height
    )
  })
  const output = await canvasBlob(canvas, "image/png", 1)
  if (!output) throw new Error("PNG encoding failed")
  return {
    blob: output,
    name: sheet ? "pixel-sprite-sheet.png" : `pixel-frame-${active + 1}.png`,
  }
}

export async function exportDrawing(
  project: Project,
  scale: number,
  active: number,
  kind: ExportKind
) {
  if (kind === "framePng" || kind === "spriteSheet")
    return png(project, scale, active, kind === "spriteSheet")
  const width = project.width * scale
  const height = project.height * scale
  const frames = project.frames
  const encoder =
    kind === "apng"
      ? (
          await import("@workspace/raster-image/apng-encoder")
        ).createApngEncoder(width, height, frames.length, 0)
      : (await import("@workspace/raster-image/gif-encoder")).createGifEncoder(
          width,
          height,
          0
        )
  for (const [index, { cells }] of frames.entries()) {
    const duration =
      kind === "apng"
        ? 1000 / project.fps
        : (Math.round(((index + 1) * 100) / project.fps) -
            Math.round((index * 100) / project.fps)) *
          10
    encoder.addFrame(framePixels(project, cells, scale), duration)
    // Let the browser repaint between frames on larger exports.
    await new Promise<void>((resolve) => setTimeout(resolve, 0))
  }
  return { blob: encoder.finish(), name: `pixel-animation.${kind}` }
}
