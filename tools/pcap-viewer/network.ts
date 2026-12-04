export type DecodedPacket = {
  protocol: string | null
  source: string | null
  destination: string | null
  missingPorts?: boolean
}

const unknown: DecodedPacket = {
  protocol: null,
  source: null,
  destination: null,
}

function ipv4Address(bytes: DataView, start: number) {
  return Array.from({ length: 4 }, (_, index) =>
    bytes.getUint8(start + index)
  ).join(".")
}

function ipv6Address(bytes: DataView, start: number) {
  const words = Array.from({ length: 8 }, (_, index) =>
    bytes.getUint16(start + 2 * index).toString(16)
  )
  let bestStart = 0
  let bestLength = 1
  let run = 0
  for (const [index, word] of words.entries()) {
    run = word === "0" ? run + 1 : 0
    if (run > bestLength) {
      bestStart = index + 1 - run
      bestLength = run
    }
  }
  return bestLength === 1
    ? words.join(":")
    : `${words.slice(0, bestStart).join(":")}::${words.slice(bestStart + bestLength).join(":")}`
}

function mac(bytes: DataView, start: number) {
  return Array.from({ length: 6 }, (_, index) =>
    bytes
      .getUint8(start + index)
      .toString(16)
      .padStart(2, "0")
  ).join(":")
}

const transports: Record<number, string> = {
  1: "ICMP",
  6: "TCP",
  17: "UDP",
  58: "ICMPv6",
}

function transport(
  bytes: DataView,
  offset: number,
  end: number,
  protocol: number,
  source: string,
  destination: string,
  ipv6: boolean,
  firstFragment: boolean
): DecodedPacket {
  const name = transports[protocol] ?? (ipv6 ? "IPv6" : "IPv4")
  if (protocol !== 6 && protocol !== 17)
    return { protocol: name, source, destination }
  if (!firstFragment || offset + 4 > end) {
    return { protocol: name, source, destination, missingPorts: true }
  }
  const endpoint = (address: string, port: number) =>
    `${ipv6 ? `[${address}]` : address}:${port}`
  return {
    protocol: name,
    source: endpoint(source, bytes.getUint16(offset)),
    destination: endpoint(destination, bytes.getUint16(offset + 2)),
  }
}

function ipv4(bytes: DataView, start: number): DecodedPacket {
  if (start + 20 > bytes.byteLength) return { ...unknown, protocol: "IPv4" }
  const versionIhl = bytes.getUint8(start)
  const headLength = (versionIhl & 15) * 4
  const totalLength = bytes.getUint16(start + 2)
  if (versionIhl >> 4 !== 4 || headLength < 20 || totalLength < headLength) {
    return { ...unknown, protocol: "IPv4" }
  }
  return transport(
    bytes,
    start + headLength,
    Math.min(bytes.byteLength, start + totalLength),
    bytes.getUint8(start + 9),
    ipv4Address(bytes, start + 12),
    ipv4Address(bytes, start + 16),
    false,
    (bytes.getUint16(start + 6) & 0x1fff) === 0
  )
}

const ipv6Extensions = new Set([0, 43, 44, 51, 60, 135, 139, 140])

function ipv6(bytes: DataView, start: number): DecodedPacket {
  if (start + 40 > bytes.byteLength || bytes.getUint8(start) >> 4 !== 6) {
    return { ...unknown, protocol: "IPv6" }
  }
  const source = ipv6Address(bytes, start + 8)
  const destination = ipv6Address(bytes, start + 24)
  const parent = { protocol: "IPv6", source, destination }
  let protocol = bytes.getUint8(start + 6)
  let offset = start + 40
  const length = bytes.getUint16(start + 4)
  const end = length
    ? Math.min(bytes.byteLength, offset + length)
    : bytes.byteLength
  while (ipv6Extensions.has(protocol)) {
    if (offset + 2 > end) return parent
    const next = bytes.getUint8(offset)
    if (protocol === 44) {
      if (offset + 8 > end) return parent
      if (bytes.getUint16(offset + 2) & 0xfff8) {
        return transport(
          bytes,
          offset,
          end,
          next,
          source,
          destination,
          true,
          false
        )
      }
      offset += 8
    } else {
      const size = bytes.getUint8(offset + 1)
      offset += protocol === 51 ? (size + 2) * 4 : (size + 1) * 8
    }
    if (offset > end) return parent
    protocol = next
  }
  return transport(
    bytes,
    offset,
    end,
    protocol,
    source,
    destination,
    true,
    true
  )
}

function etherPayload(
  bytes: DataView,
  type: number,
  start: number
): DecodedPacket | undefined {
  while (type === 0x8100 || type === 0x88a8 || type === 0x9100) {
    if (start + 4 > bytes.byteLength) return
    type = bytes.getUint16(start + 2)
    start += 4
  }
  if (type === 0x0800) return ipv4(bytes, start)
  if (type === 0x86dd) return ipv6(bytes, start)
  if (type === 0x0806) {
    if (
      start + 28 <= bytes.byteLength &&
      bytes.getUint16(start + 2) === 0x0800 &&
      bytes.getUint16(start + 4) === 0x0604
    ) {
      return {
        protocol: "ARP",
        source: ipv4Address(bytes, start + 14),
        destination: ipv4Address(bytes, start + 24),
      }
    }
    return { ...unknown, protocol: "ARP" }
  }
  return undefined
}

function rawIp(bytes: DataView, start: number) {
  if (start >= bytes.byteLength) return unknown
  const version = bytes.getUint8(start) >> 4
  if (version === 4) return ipv4(bytes, start)
  if (version === 6) return ipv6(bytes, start)
  return unknown
}

export function decodePacket(bytes: DataView, link: number): DecodedPacket {
  switch (link) {
    case 1:
      if (bytes.byteLength < 14) return unknown
      return (
        etherPayload(bytes, bytes.getUint16(12), 14) ?? {
          protocol: null,
          source: mac(bytes, 6),
          destination: mac(bytes, 0),
        }
      )
    case 0:
    case 108:
      return rawIp(bytes, 4)
    case 101:
      return rawIp(bytes, 0)
    case 113:
      return bytes.byteLength >= 16
        ? (etherPayload(bytes, bytes.getUint16(14), 16) ?? unknown)
        : unknown
    case 276:
      return bytes.byteLength >= 20
        ? (etherPayload(bytes, bytes.getUint16(0), 20) ?? unknown)
        : unknown
    case 228:
      return ipv4(bytes, 0)
    case 229:
      return ipv6(bytes, 0)
    default:
      return unknown
  }
}
