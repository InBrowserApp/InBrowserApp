import { blobSource, checkRange, dataView, DiscError } from "./source"
import type { DiscEntry, DiscVolume } from "./source"

const entrySize = 32
const fat12Limit = 4085
const fat16Limit = 65525
const cp437 =
  "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒ" +
  "áíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐" +
  "└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀" +
  "αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ "

function readLayout(boot: DataView, size: number) {
  const sectorBytes = boot.getUint16(11, true)
  const sectorsPerCluster = boot.getUint8(13)
  const reserved = boot.getUint16(14, true)
  const tables = boot.getUint8(16)
  const rootBytes = boot.getUint16(17, true) * entrySize
  const sectors = boot.getUint16(19, true) || boot.getUint32(32, true)
  const fatSectors = boot.getUint16(22, true)
  const rootSector = reserved + tables * fatSectors
  const dataSector = rootSector + Math.ceil(rootBytes / sectorBytes)
  const clusters = Math.floor((sectors - dataSector) / sectorsPerCluster)

  if (
    ![512, 1024, 2048, 4096].includes(sectorBytes) ||
    !sectorsPerCluster ||
    (sectorsPerCluster & (sectorsPerCluster - 1)) !== 0 ||
    !reserved ||
    !tables ||
    !rootBytes ||
    !fatSectors ||
    clusters < 1 ||
    clusters >= fat16Limit
  ) {
    throw new DiscError("unsupportedFilesystem")
  }

  const fat12 = clusters < fat12Limit
  const fatBytes = Math.ceil((clusters + 2) * (fat12 ? 1.5 : 2))
  checkRange(fatSectors * sectorBytes, 0, fatBytes)
  checkRange(size, 0, sectors * sectorBytes)
  return {
    fat12,
    fatOffset: reserved * sectorBytes,
    fatBytes,
    rootOffset: rootSector * sectorBytes,
    rootBytes,
    dataOffset: dataSector * sectorBytes,
    clusterBytes: sectorsPerCluster * sectorBytes,
    lastCluster: clusters + 1,
  }
}

function dosName(bytes: Uint8Array) {
  return Array.from(bytes, (byte, index) => {
    const value = index === 0 && byte === 0x05 ? 0xe5 : byte
    return value < 0x80 ? String.fromCharCode(value) : cp437[value - 0x80]
  })
    .join("")
    .replace(/ +$/, "")
}

function shortName(entry: Uint8Array) {
  const stem = dosName(entry.subarray(0, 8))
  const ext = dosName(entry.subarray(8, 11))
  const flags = entry[12]!
  const base = flags & 0x08 ? stem.toLowerCase() : stem
  return ext ? base + "." + (flags & 0x10 ? ext.toLowerCase() : ext) : base
}

type LongName = { remaining: number; checksum: number; parts: string[] }

function readLongName(entry: Uint8Array, position: number, current?: LongName) {
  const index = position & 0x1f
  const checksum = entry[13]!
  const next =
    position & 0x40 ? { remaining: index, checksum, parts: [] } : current
  if (
    !next ||
    index === 0 ||
    index > 20 ||
    index !== next.remaining ||
    checksum !== next.checksum
  ) {
    return
  }

  const view = dataView(entry)
  const units = [1, 3, 5, 7, 9, 14, 16, 18, 20, 22, 24, 28, 30]
  next.parts.unshift(
    String.fromCharCode(...units.map((offset) => view.getUint16(offset, true)))
  )
  next.remaining--
  return next
}

function directoryName(entry: Uint8Array, longName?: LongName) {
  if (longName?.remaining === 0) {
    let checksum = 0
    for (const byte of entry.subarray(0, 11)) {
      checksum = (((checksum >>> 1) | (checksum << 7)) + byte) & 0xff
    }
    if (checksum === longName.checksum) {
      const name = longName.parts
        .join("")
        .split("\0")[0]!
        .replace(/\uffff+$/, "")
      if (name && !/[\\/]/.test(name)) return name
    }
  }
  return shortName(entry)
}

export async function openFloppyImage(image: Blob): Promise<DiscVolume> {
  if (image.size < 512) throw new DiscError("invalidImage")
  const source = blobSource(image)
  const boot = await source.read(0, 62)
  const layout = readLayout(dataView(boot), image.size)
  const { fat12, clusterBytes, dataOffset, lastCluster } = layout
  const fat = dataView(await source.read(layout.fatOffset, layout.fatBytes))
  const reservedCluster = fat12 ? 0xff0 : 0xfff0
  const endOfChain = fat12 ? 0xff8 : 0xfff8

  function isDataCluster(cluster: number) {
    return cluster >= 2 && cluster <= lastCluster && cluster < reservedCluster
  }

  function* clusterChain(start: number) {
    if (!isDataCluster(start)) throw new DiscError("invalidImage")
    const seen = new Set<number>()
    for (let cluster = start; cluster < endOfChain;) {
      seen.add(cluster)
      const value = fat.getUint16(
        fat12 ? cluster + (cluster >>> 1) : cluster * 2,
        true
      )
      const next = fat12 ? (cluster & 1 ? value >>> 4 : value & 0xfff) : value
      if (next < endOfChain && (!isDataCluster(next) || seen.has(next))) {
        throw new DiscError("invalidImage")
      }
      yield dataOffset + (cluster - 2) * clusterBytes
      cluster = next
    }
  }

  function extract(start: number, size: number) {
    const parts: Blob[] = []
    let remaining = size
    let first = 0
    let end = 0
    if (remaining === 0) return new Blob()
    for (const offset of clusterChain(start)) {
      if (offset !== end) {
        if (end > first) parts.push(image.slice(first, end))
        first = offset
      }
      const length = Math.min(remaining, clusterBytes)
      end = offset + length
      remaining -= length
      if (remaining === 0) {
        parts.push(image.slice(first, end))
        return new Blob(parts)
      }
    }
    throw new DiscError("invalidImage")
  }

  function directory() {
    const entries: DiscEntry[] = []
    let label = ""
    let longName: LongName | undefined

    function append(bytes: Uint8Array) {
      for (let offset = 0; offset < bytes.length; offset += entrySize) {
        const entry = bytes.subarray(offset, offset + entrySize)
        const first = entry[0]!
        const attr = entry[11]!
        if (first === 0) return false
        if (first === 0xe5) {
          longName = undefined
          continue
        }
        if (attr === 0x0f) {
          longName = readLongName(entry, first, longName)
          continue
        }

        const name = directoryName(entry, longName)
        longName = undefined
        if (attr & 0x08) {
          label = dosName(entry.subarray(0, 11))
        } else if (name && name !== "." && name !== "..") {
          const view = dataView(entry)
          const cluster = view.getUint16(26, true)
          const size = view.getUint32(28, true)
          entries.push(
            attr & 0x10
              ? { kind: "folder", name, list: () => listClusters(cluster) }
              : {
                  kind: "file",
                  name,
                  size,
                  download: async () => extract(cluster, size),
                }
          )
        }
      }
      return true
    }

    return {
      append,
      entries,
      get label() {
        return label
      },
    }
  }

  async function listClusters(start: number) {
    const dir = directory()
    for (const offset of clusterChain(start)) {
      const bytes = await source.read(offset, clusterBytes)
      if (!dir.append(bytes)) break
    }
    return dir.entries
  }

  const dir = directory()
  dir.append(await source.read(layout.rootOffset, layout.rootBytes))
  const label =
    dir.label || (boot[38] === 0x29 ? dosName(boot.subarray(43, 54)) : "")
  return {
    label: label === "NO NAME" ? "" : label,
    root: { kind: "folder", name: "", list: async () => [...dir.entries] },
  }
}
