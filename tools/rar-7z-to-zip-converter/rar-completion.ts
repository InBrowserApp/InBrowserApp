function crc32(bytes: Uint8Array) {
  let crc = 0xffffffff
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

// RAR 5 encodes header fields as little-endian base-128 integers.
function rarFields(bytes: Uint8Array, position: number) {
  return {
    get position() {
      return position
    },
    read() {
      let value = 0n
      for (let shift = 0; shift < 70 && position < bytes.length; shift += 7) {
        const byte = bytes[position++]!
        value |= BigInt(byte & 0x7f) << BigInt(shift)
        if (!(byte & 0x80)) return value
      }
      return null
    },
  }
}

function singleVolume(prefix: Uint8Array) {
  if (prefix[6] === 0) {
    // RAR 4 main header: type 0x73 followed by volume/header-encryption flags.
    return prefix[9] === 0x73 && !(prefix[10]! & 0x81)
  }
  const header = rarFields(prefix, 8 + 4)
  header.read() // Header size
  if (header.read() !== 1n) return false // Archive header
  const flags = header.read()
  if (flags === null || flags & 2n) return false
  if (flags & 1n) header.read() // Extra area size
  const archiveFlags = header.read()
  return archiveFlags !== null && !(archiveFlags & 1n)
}

function rar4End(bytes: Uint8Array) {
  if (bytes[2] !== 0x7b) return false
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  return (
    view.getUint16(5, true) === bytes.length &&
    !(view.getUint16(3, true) & 1) &&
    view.getUint16(0, true) === (crc32(bytes.subarray(2)) & 0xffff)
  )
}

function rar5End(bytes: Uint8Array) {
  const header = rarFields(bytes, 4)
  const size = header.read()
  if (size !== BigInt(bytes.length - header.position) || header.read() !== 5n)
    return false
  const flags = header.read()
  const endFlags = header.read()
  if (
    flags === null ||
    flags & 3n ||
    endFlags === null ||
    endFlags & 1n ||
    header.position !== bytes.length
  )
    return false
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  return view.getUint32(0, true) === crc32(bytes.subarray(4))
}

export async function hasCompleteRar(file: File, prefix: Uint8Array) {
  if (!singleVolume(prefix)) return false
  const rar5 = prefix[6] === 1
  // RAR 4 has a 7-byte end record plus optional CRC, volume and reserved
  // fields. RAR 5 has a CRC32, header size and three integer fields.
  const maximum = rar5 ? 4 + 3 + 3 * 10 : 7 + 4 + 2 + 7
  const minimum = rar5 ? 8 : 7
  const tail = new Uint8Array(await file.slice(-maximum).arrayBuffer())
  const endRecord = rar5 ? rar5End : rar4End
  // libarchive accepts EOF in place of the end marker, including when
  // truncation cleanly removes a suffix of a valid archive.
  for (let offset = 0; offset <= tail.length - minimum; offset++) {
    if (endRecord(tail.subarray(offset))) return true
  }
  return false
}
