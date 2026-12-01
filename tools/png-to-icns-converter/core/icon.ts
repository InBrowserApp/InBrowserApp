export type Framing = "fit" | "fill"

const representations = [
  ["icp4", 16],
  ["ic11", 32],
  ["icp5", 32],
  ["ic12", 64],
  ["ic07", 128],
  ["ic13", 256],
  ["ic08", 256],
  ["ic14", 512],
  ["ic09", 512],
  ["ic10", 1024],
] as const

export const iconSizes = [...new Set(representations.map(([, size]) => size))]
type IconSize = (typeof iconSizes)[number]

export function squarePlacement(
  width: number,
  height: number,
  size: number,
  framing: Framing
) {
  const scale =
    size /
    (framing === "fit" ? Math.max(width, height) : Math.min(width, height))
  const drawWidth = width * scale
  const drawHeight = height * scale
  return {
    x: (size - drawWidth) / 2,
    y: (size - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  }
}

function header(tag: string, bytes: number) {
  const result = new Uint8Array(8)
  result.set(new TextEncoder().encode(tag))
  new DataView(result.buffer).setUint32(4, bytes)
  return result
}

export function buildIcns(frames: ReadonlyMap<IconSize, Blob>) {
  const parts: BlobPart[] = []
  let length = 8
  for (const [tag, size] of representations) {
    const png = frames.get(size)
    if (!png) throw new Error("Missing PNG representation")
    const entryLength = 8 + png.size
    parts.push(header(tag, entryLength), png)
    length += entryLength
  }
  return new Blob([header("icns", length), ...parts], { type: "image/icns" })
}
