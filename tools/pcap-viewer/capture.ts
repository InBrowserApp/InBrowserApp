import { decodePacket } from "./network"

export const maxPackets = 200_000
const nanosecondsPerSecond = 1_000_000_000n
const sectionHeader = 0x0a0d0d0a

export type Packet = {
  number: number
  time: bigint | null
  length: number
  protocol: string | null
  source: string | null
  destination: string | null
}

export type Conversation = {
  protocol: string | null
  first: string
  second: string
  packets: number
  bytes: number
}

export type Capture = {
  format: "PCAP" | "PCAPNG"
  interfaces: number
  firstTimestamp: bigint | null
  packets: Packet[]
  conversations: Conversation[]
  limited: boolean
}

class CaptureReader {
  private offset = 0
  private window = new ArrayBuffer(0)

  constructor(private file: Blob) {}

  get size() {
    return this.file.size
  }

  async read(offset: number, length: number) {
    if (offset + length > this.size) throw new Error("Incomplete capture")
    if (
      offset < this.offset ||
      offset + length > this.offset + this.window.byteLength
    ) {
      this.window = await this.file
        .slice(offset, offset + Math.max(length, 1024 * 1024))
        .arrayBuffer()
      this.offset = offset
    }
    return new DataView(this.window, offset - this.offset, length)
  }
}

function createCapture(format: Capture["format"]): Capture {
  return {
    format,
    interfaces: 0,
    firstTimestamp: null,
    packets: [],
    conversations: [],
    limited: false,
  }
}

async function readClassic(
  reader: CaptureReader,
  magic: number,
  add: AddPacket,
  capture: Capture,
  limit: number
) {
  const little = magic === 0xd4c3b2a1 || magic === 0x4d3cb2a1
  const nanosecond = magic === 0xa1b23c4d || magic === 0x4d3cb2a1
  if (!little && !nanosecond && magic !== 0xa1b2c3d4)
    throw new Error("Unknown capture signature")
  const header = await reader.read(0, 24)
  if (header.getUint16(4, little) !== 2 || header.getUint16(6, little) !== 4) {
    throw new Error("Unsupported PCAP version")
  }
  const link = header.getUint32(20, little) & 0xffff
  capture.interfaces = 1
  let offset = 24
  while (offset < reader.size) {
    const record = await reader.read(offset, 16)
    const size = record.getUint32(8, little)
    const end = offset + 16 + size
    if (end > reader.size) throw new Error("Incomplete packet")
    if (capture.packets.length === limit) {
      capture.limited = true
      return
    }
    const time =
      BigInt(record.getUint32(0, little)) * nanosecondsPerSecond +
      BigInt(record.getUint32(4, little)) * (nanosecond ? 1n : 1000n)
    await add(offset + 16, size, record.getUint32(12, little), link, time)
    offset = end
  }
}

type CaptureInterface = {
  link: number
  snap: number
  ticksPerSecond: bigint
  offset: bigint
}

async function readInterface(
  reader: CaptureReader,
  start: number,
  end: number,
  little: boolean
) {
  if (start + 16 > end) throw new Error("Incomplete interface block")
  const data = await reader.read(start + 8, 8)
  const result: CaptureInterface = {
    link: data.getUint16(0, little),
    snap: data.getUint32(4, little),
    ticksPerSecond: 1_000_000n,
    offset: 0n,
  }
  let optionStart = start + 16
  while (optionStart + 4 <= end) {
    const option = await reader.read(optionStart, 4)
    const type = option.getUint16(0, little)
    if (type === 0) break
    const size = option.getUint16(2, little)
    const body = optionStart + 4
    optionStart = body + Math.ceil(size / 4) * 4
    if (optionStart > end) throw new Error("Incomplete interface option")
    if (type === 9 && size === 1) {
      const resolution = (await reader.read(body, 1)).getUint8(0)
      result.ticksPerSecond =
        (resolution < 128 ? 10n : 2n) ** BigInt(resolution & 127)
    }
    if (type === 14 && size === 8) {
      result.offset = (await reader.read(body, 8)).getBigInt64(0, little)
    }
  }
  return result
}

async function readExtended(
  reader: CaptureReader,
  add: AddPacket,
  capture: Capture,
  limit: number
) {
  let offset = 0
  let little = true
  let interfaces: CaptureInterface[] = []
  while (offset < reader.size) {
    const header = await reader.read(offset, 12)
    const section = header.getUint32(0) === sectionHeader
    if (section) {
      const order = header.getUint32(8)
      if (order !== 0x1a2b3c4d && order !== 0x4d3c2b1a)
        throw new Error("Invalid byte order")
      little = order === 0x4d3c2b1a
    }
    const type = header.getUint32(0, little)
    const size = header.getUint32(4, little)
    const end = offset + size - 4
    if (
      size < 12 ||
      size % 4 ||
      (await reader.read(end, 4)).getUint32(0, little) !== size
    ) {
      throw new Error("Invalid block length")
    }
    if (section) {
      if (
        size < 28 ||
        (await reader.read(offset + 12, 2)).getUint16(0, little) !== 1
      ) {
        throw new Error("Unsupported PCAPNG section")
      }
      interfaces = []
    } else if (type === 1) {
      interfaces.push(await readInterface(reader, offset, end, little))
      capture.interfaces++
    } else if (type === 2 || type === 3 || type === 6) {
      if (capture.packets.length === limit) {
        capture.limited = true
        return
      }
      if (type === 3) {
        const iface = interfaces[0]
        if (size < 16 || !iface) throw new Error("Invalid simple packet block")
        const length = header.getUint32(8, little)
        const saved = iface.snap ? Math.min(length, iface.snap) : length
        if (Math.ceil(saved / 4) * 4 !== size - 16)
          throw new Error("Invalid simple packet length")
        await add(offset + 12, saved, length, iface.link, null)
      } else {
        if (size < 32) throw new Error("Incomplete packet block")
        const id =
          type === 2 ? header.getUint16(8, little) : header.getUint32(8, little)
        const iface = interfaces[id]
        if (!iface) throw new Error("Unknown capture interface")
        const packet = await reader.read(offset + 12, 16)
        const ticks =
          (BigInt(packet.getUint32(0, little)) << 32n) |
          BigInt(packet.getUint32(4, little))
        const saved = packet.getUint32(8, little)
        if (offset + 28 + Math.ceil(saved / 4) * 4 > end)
          throw new Error("Invalid packet length")
        const time =
          iface.offset * nanosecondsPerSecond +
          (ticks * nanosecondsPerSecond) / iface.ticksPerSecond
        await add(
          offset + 28,
          saved,
          packet.getUint32(12, little),
          iface.link,
          time
        )
      }
    }
    offset += size
  }
}

type AddPacket = (
  offset: number,
  saved: number,
  length: number,
  link: number,
  time: bigint | null
) => Promise<void>

export async function readCapture(
  file: Blob,
  limit = maxPackets
): Promise<Capture> {
  const reader = new CaptureReader(file)
  const magic = (await reader.read(0, 4)).getUint32(0)
  const capture = createCapture(magic === sectionHeader ? "PCAPNG" : "PCAP")
  const conversations = new Map<string, Conversation>()
  const add: AddPacket = async (offset, saved, length, link, time) => {
    const { protocol, source, destination, missingPorts } = decodePacket(
      await reader.read(offset, Math.min(saved, 512)),
      link
    )
    capture.packets.push({
      number: capture.packets.length + 1,
      time,
      length,
      protocol,
      source,
      destination,
    })
    capture.firstTimestamp ??= time
    if (!source || !destination || missingPorts) return
    const [first, second] =
      source < destination ? [source, destination] : [destination, source]
    const key = `${protocol ?? ""}|${first}|${second}`
    const existing = conversations.get(key)
    if (existing) {
      existing.packets++
      existing.bytes += length
    } else {
      conversations.set(key, {
        protocol,
        first,
        second,
        packets: 1,
        bytes: length,
      })
    }
  }
  if (capture.format === "PCAPNG")
    await readExtended(reader, add, capture, limit)
  else await readClassic(reader, magic, add, capture, limit)
  capture.conversations = [...conversations.values()].sort(
    (a, b) => b.packets - a.packets || b.bytes - a.bytes
  )
  return capture
}
