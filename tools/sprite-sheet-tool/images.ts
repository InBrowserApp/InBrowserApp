import { loadImageSource } from "@workspace/raster-image/browser-canvas"
import {
  createCanvas,
  encodePng,
  zipOutput,
  exportTiles,
} from "@workspace/raster-image/png-tiles"
import { detectImage } from "@workspace/raster-image/detect"
import { ATLAS_IMAGE, ATLAS_JSON, atlasCoordinates } from "./core/coordinates"
import { type Frame, type Layout, type Size } from "./core/layout"

export type SpriteFile = Size & { file: File; name: string }

export async function readSprite(file: File): Promise<SpriteFile> {
  const kind = detectImage(new Uint8Array(await file.arrayBuffer()))
  if (kind.format !== "PNG" || kind.poster)
    throw new Error("Expected a still PNG")
  const source = await loadImageSource(file)
  try {
    return { file, name: file.name, width: source.width, height: source.height }
  } finally {
    source.cleanup?.()
  }
}

export async function paintAtlas(
  context: CanvasRenderingContext2D,
  layout: Layout<SpriteFile>,
  signal?: AbortSignal
) {
  const scaleX = context.canvas.width / layout.width
  const scaleY = context.canvas.height / layout.height
  for (const frame of layout.frames) {
    if (signal?.aborted) return
    const source = await loadImageSource(frame.file)
    try {
      if (signal?.aborted) return
      context.drawImage(
        source.image,
        frame.x * scaleX,
        frame.y * scaleY,
        frame.width * scaleX,
        frame.height * scaleY
      )
    } finally {
      source.cleanup?.()
    }
  }
}

export async function exportAtlas(layout: Layout<SpriteFile>) {
  const { canvas, context } = createCanvas(layout)
  try {
    await paintAtlas(context, layout)
    const archive = zipOutput(2)
    await archive.add(ATLAS_IMAGE, await encodePng(canvas))
    await archive.add(
      ATLAS_JSON,
      new Blob([JSON.stringify(atlasCoordinates(layout), null, 2)], {
        type: "application/json",
      })
    )
    return archive.finish()
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}

export async function exportSprites(sheet: SpriteFile, frames: Frame[]) {
  const source = await loadImageSource(sheet.file)
  try {
    return await exportTiles(source, frames)
  } finally {
    source.cleanup?.()
  }
}
