export type StickerInfo = {
  width: number
  height: number
  count: number
  plays: number
  seconds: number
  colorType: number
  transparent: boolean
  moves: boolean
}

export function checkSticker(info: StickerInfo, size: number, name: string) {
  const {
    width,
    height,
    count,
    plays,
    seconds,
    colorType,
    transparent,
    moves,
  } = info
  const total = plays === 0 ? Infinity : seconds * plays
  const rounded = Math.round(seconds)
  return {
    total,
    fileSize: size <= 1_000_000,
    dimensions: width <= 320 && height <= 270 && Math.max(width, height) >= 270,
    frames: count >= 5 && count <= 20,
    loopDuration:
      rounded >= 1 && rounded <= 4 && Math.abs(seconds - rounded) < 1e-9,
    plays: plays >= 1 && plays <= 4,
    totalDuration: total <= 4 + 1e-9,
    color: colorType === 2 || colorType === 6,
    transparency: transparent,
    motion: moves,
    extension: /\.png$/i.test(name),
  }
}

export function pngDownloadName(name: string, compressed: boolean) {
  const stem = name.replace(/\.[^.]*$/, "").trim() || "animation"
  return `${stem}${compressed ? "-compressed" : ""}.png`
}
