import potpack from "potpack"

import { ZIP_ENTRY_LIMIT } from "@workspace/raster-image/png-tiles"
export { ZIP_ENTRY_LIMIT }
export type Size = { width: number; height: number }
export type Sprite = Size & { name: string }
export type Frame = Sprite & { x: number; y: number }
export type Layout<T extends Sprite = Sprite> = Size & {
  frames: (Omit<T, "name"> & Frame)[]
}
export type Grid = {
  columns: number
  rows: number
  gap: number
  margin: number
}

export function reserveSpriteName() {
  const used = new Set<string>()
  return (name: string) => {
    const leaf = name.split(/[\\/]/).at(-1)!
    let base =
      leaf
        .normalize("NFC")
        .replace(/\.[^.]+$/, "")
        .replace(/[<>:"|?*\p{Cc}]/gu, "-")
        .trim() || "sprite"
    if (/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(base)) {
      base = `_${base}`
    }
    let filename = `${base}.png`
    let index = 2
    while (used.has(filename.toLowerCase())) filename = `${base}-${index++}.png`
    used.add(filename.toLowerCase())
    return filename
  }
}

export function packSprites<T extends Sprite>(
  sprites: T[],
  gap: number
): Layout<T> {
  const reserve = reserveSpriteName()
  const boxes = sprites.map((sprite) => ({
    sprite,
    w: sprite.width + gap,
    h: sprite.height + gap,
    x: 0,
    y: 0,
  }))
  // potpack reorders its input while placing the same box objects.
  const size = potpack([...boxes])
  const frames = boxes.map(({ sprite, x, y }) => ({
    ...sprite,
    name: reserve(sprite.name),
    x,
    y,
  }))
  return { width: size.w - gap, height: size.h - gap, frames }
}

export function gridFrames(
  size: Size,
  { columns, rows, gap, margin }: Grid
): Frame[] | null {
  const count = columns * rows
  if (
    ![columns, rows, gap, margin].every(Number.isSafeInteger) ||
    columns < 1 ||
    rows < 1 ||
    gap < 0 ||
    margin < 0 ||
    count > ZIP_ENTRY_LIMIT
  )
    return null
  const width = (size.width - margin * 2 - (columns - 1) * gap) / columns
  const height = (size.height - margin * 2 - (rows - 1) * gap) / rows
  if (
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1
  )
    return null
  const digits = Math.max(3, String(count).length)
  return Array.from({ length: count }, (_, at) => ({
    x: margin + (at % columns) * (width + gap),
    y: margin + Math.floor(at / columns) * (height + gap),
    width,
    height,
    name: `sprite-${String(at + 1).padStart(digits, "0")}.png`,
  }))
}
