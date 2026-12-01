import {
  ZIP_ENTRY_LIMIT,
  uniqueNames,
  type Frame,
  type Layout,
  type Size,
} from "./layout"

export const ATLAS_IMAGE = "sprite-sheet.png"
export const ATLAS_JSON = "sprite-sheet.json"

export function atlasCoordinates({ width, height, frames }: Layout) {
  const entries = frames.map(
    ({ name, x, y, width, height }) =>
      [
        name,
        {
          frame: { x, y, w: width, h: height },
          rotated: false,
          trimmed: false,
          spriteSourceSize: { x: 0, y: 0, w: width, h: height },
          sourceSize: { w: width, h: height },
        },
      ] as const
  )
  return {
    frames: Object.fromEntries(entries),
    meta: {
      app: "InBrowser.App",
      image: ATLAS_IMAGE,
      format: "RGBA8888",
      size: { w: width, h: height },
      scale: "1",
    },
  }
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function integer(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value)
}

export function readCoordinates(input: unknown, size: Size): Frame[] | null {
  if (!record(input) || !record(input.frames)) return null
  const entries = Object.entries(input.frames)
  if (!entries.length || entries.length > ZIP_ENTRY_LIMIT) return null
  if (
    record(input.meta) &&
    record(input.meta.size) &&
    (input.meta.size.w !== size.width || input.meta.size.h !== size.height)
  )
    return null
  const names = uniqueNames(entries.map(([name]) => name))
  const frames: Frame[] = []
  for (const [index, [, entry]] of entries.entries()) {
    if (
      !record(entry) ||
      entry.rotated ||
      entry.trimmed ||
      !record(entry.frame)
    )
      return null
    const { x, y, w, h } = entry.frame
    if (
      !integer(x) ||
      !integer(y) ||
      !integer(w) ||
      !integer(h) ||
      x < 0 ||
      y < 0 ||
      w < 1 ||
      h < 1 ||
      x + w > size.width ||
      y + h > size.height
    )
      return null
    frames.push({ name: names[index]!, x, y, width: w, height: h })
  }
  return frames
}
