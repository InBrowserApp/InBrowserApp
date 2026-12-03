import { readSfnt, readUnicodeCoverage } from "@workspace/font-data"
import type { FontDetails } from "../types"

export function readFont(data: Uint8Array) {
  const { kind, tables } = readSfnt(data)
  const hasCharacter = readUnicodeCoverage(tables.get("cmap")!)
  const os2 = tables.get("OS/2")
  const selection = os2 && os2.byteLength >= 64 ? os2.getUint16(62) : 0
  const macStyle = tables.get("head")!.getUint16(44)
  const details: FontDetails = {
    extension: kind,
    glyphCount: tables.get("maxp")!.getUint16(4),
    weight: String(os2 ? os2.getUint16(4) : 400),
    style:
      selection & 1 || macStyle & 2
        ? "italic"
        : selection & 512
          ? "oblique"
          : "normal",
  }
  const fvar = tables.get("fvar")
  if (fvar) {
    const start = fvar.getUint16(4)
    const axisCount = fvar.getUint16(8)
    const axisSize = fvar.getUint16(10)
    for (let i = 0; i < axisCount; i++) {
      const axis = start + i * axisSize
      if (fvar.getUint32(axis) === 0x77676874) {
        details.weight = `${fvar.getInt32(axis + 4) / 65536} ${fvar.getInt32(axis + 12) / 65536}`
      }
    }
  }
  return { details, hasCharacter }
}
