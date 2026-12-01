import potpack from "potpack"

export const ZIP_ENTRY_LIMIT = 0xffff
export type Size = { width: number; height: number }
export type Sprite = Size & { name: string }
export type Frame = Sprite & { x: number; y: number }
export type Layout = Size & { frames: Frame[] }
export type Grid = {
  columns: number
  rows: number
  gap: number
  margin: number
}

export function uniqueNames(names: string[]) {
  const used = new Set<string>()
  return names.map((name) => {
    const leaf = name.split(/[\\/]/).at(-1)!
    const base =
      leaf
        .replace(/\.[^.]+$/, "")
        .replace(/[<>:"|?*]/g, "-")
        .trim() || "sprite"
    let filename = `${base}.png`
    let index = 2
    while (used.has(filename)) filename = `${base}-${index++}.png`
    used.add(filename)
    return filename
  })
}

export function packSprites(sprites: Sprite[], gap: number): Layout {
  const names = uniqueNames(sprites.map(({ name }) => name))
  const boxes = sprites.map(({ width, height }) => ({
    w: width + gap,
    h: height + gap,
    x: 0,
    y: 0,
  }))
  // potpack reorders its input while placing the same box objects.
  const size = potpack([...boxes])
  const frames = sprites.map((sprite, index) => ({
    ...sprite,
    name: names[index]!,
    x: boxes[index]!.x,
    y: boxes[index]!.y,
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
