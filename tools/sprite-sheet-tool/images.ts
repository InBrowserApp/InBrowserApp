import {
  canvasBlob,
  loadImageSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { detectImage } from "@workspace/raster-image/detect"
import { Zip, ZipPassThrough } from "fflate"
import { ATLAS_IMAGE, ATLAS_JSON, atlasCoordinates } from "./core/coordinates"
import {
  ZIP_ENTRY_LIMIT,
  type Frame,
  type Layout,
  type Size,
} from "./core/layout"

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

function createCanvas({ width, height }: Size) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas unavailable")
  context.fillRect(width - 1, height - 1, 1, 1)
  if (context.getImageData(width - 1, height - 1, 1, 1).data[3] !== 255)
    throw new Error("Canvas size unavailable")
  context.clearRect(width - 1, height - 1, 1, 1)
  context.imageSmoothingEnabled = false
  return { canvas, context }
}

async function encodePng(canvas: HTMLCanvasElement) {
  const blob = await canvasBlob(canvas, "image/png", 1)
  if (!blob || blob.type !== "image/png") throw new Error("PNG unavailable")
  return blob
}

export async function paintAtlas(
  context: CanvasRenderingContext2D,
  sprites: SpriteFile[],
  layout: Layout,
  signal?: AbortSignal
) {
  const scaleX = context.canvas.width / layout.width
  const scaleY = context.canvas.height / layout.height
  for (const [index, frame] of layout.frames.entries()) {
    if (signal?.aborted) return
    const source = await loadImageSource(sprites[index]!.file)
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

function zipOutput(count: number) {
  if (count > ZIP_ENTRY_LIMIT) throw new Error("ZIP entry limit exceeded")
  const chunks: Uint8Array<ArrayBuffer>[] = []
  let size = 0
  const zip = new Zip((error, bytes) => {
    if (error) throw error
    size += bytes.byteLength
    if (size > 0xffff_ffff) throw new Error("ZIP size limit exceeded")
    chunks.push(bytes)
  })
  return {
    async add(name: string, file: Blob) {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const entry = new ZipPassThrough(name)
      zip.add(entry)
      entry.push(bytes, true)
    },
    finish() {
      zip.end()
      return new Blob(chunks, { type: "application/zip" })
    },
  }
}

export async function exportAtlas(sprites: SpriteFile[], layout: Layout) {
  const { canvas, context } = createCanvas(layout)
  try {
    await paintAtlas(context, sprites, layout)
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

async function extractFrame(source: LoadedImageSource, frame: Frame) {
  const { canvas, context } = createCanvas(frame)
  try {
    context.drawImage(
      source.image,
      frame.x,
      frame.y,
      frame.width,
      frame.height,
      0,
      0,
      frame.width,
      frame.height
    )
    return await encodePng(canvas)
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}

export async function exportSprites(sheet: SpriteFile, frames: Frame[]) {
  const source = await loadImageSource(sheet.file)
  try {
    const archive = zipOutput(frames.length)
    for (const frame of frames)
      await archive.add(frame.name, await extractFrame(source, frame))
    return archive.finish()
  } finally {
    source.cleanup?.()
  }
}
