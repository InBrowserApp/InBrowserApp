// Firefox stores one raw LZ4 block after a magic string and a little-endian size.
// Validate every run before copying. A malformed block must never grow past the header size.
export function unpack(bytes: Uint8Array, limit: number) {
  if (!new TextEncoder().encode("mozLz40\0").every((v, i) => bytes[i] === v))
    return bytes
  if (bytes.length < 13) return null
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(8, true)
  if (size > limit) return "large"
  const output = new Uint8Array(size)
  let pos = 12,
    written = 0
  function length(n: number) {
    if (n !== 15) return n
    let extra
    do {
      if (pos === bytes.length) return Infinity
      extra = bytes[pos++]!
      n += extra
    } while (extra === 255)
    return n
  }
  while (true) {
    const token = bytes[pos++]!
    const literals = length(token >>> 4)
    if (pos + literals > bytes.length || written + literals > size) return null
    output.set(bytes.subarray(pos, pos + literals), written)
    pos += literals
    written += literals
    if (pos === bytes.length) return written === size ? output : null
    if (pos + 2 > bytes.length || size - written < 12) return null
    const offset = bytes[pos++]! | (bytes[pos++]! << 8)
    if (!offset || offset > written) return null
    const count = length(token & 15) + 4
    if (pos === bytes.length || written + count > size - 5) return null
    // Matches can overlap the bytes being written.
    for (let i = 0; i < count; i++) {
      output[written] = output[written - offset]!
      written++
    }
  }
}
