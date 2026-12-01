function elevation(x: number, y: number) {
  return (
    18 * Math.exp(-((x / 26) ** 2 + ((y + 22) / 30) ** 2)) +
    31 * Math.exp(-(((x - 23) / 26) ** 2 + ((y - 17) / 23) ** 2)) +
    12 * Math.exp(-(((x + 34) / 20) ** 2 + ((y - 21) / 27) ** 2)) +
    Math.sin(x / 8) +
    Math.cos(y / 11)
  )
}

export function terrainLas() {
  const side = 110
  const points = side * side
  const headerSize = 227
  const pointSize = 26
  const file = new ArrayBuffer(headerSize + pointSize * points)
  const view = new DataView(file)
  const header = new Uint8Array(file, 0, headerSize)
  const encoder = new TextEncoder()
  header.set(encoder.encode("LASF"))
  header.set([1, 2], 24)
  header.set(encoder.encode("InBrowser.App"), 26)
  view.setUint16(94, headerSize, true)
  view.setUint32(96, headerSize, true)
  view.setUint8(104, 2) // LAS 1.2 point format 2 includes RGB.
  view.setUint16(105, pointSize, true)
  view.setUint32(107, points, true)
  view.setUint32(111, points, true)
  for (const offset of [131, 139, 147]) view.setFloat64(offset, 0.01, true)
  const start = -side / 2
  const end = start + side - 1
  let low = Infinity
  let high = -Infinity
  for (let row = 0; row < side; row++) {
    const y = start + row
    for (let column = 0; column < side; column++) {
      const x = start + column
      const z = Math.round(100 * elevation(x, y))
      const offset = headerSize + (row * side + column) * pointSize
      low = Math.min(low, z)
      high = Math.max(high, z)
      view.setInt32(offset, x * 100, true)
      view.setInt32(offset + 4, y * 100, true)
      view.setInt32(offset + 8, z, true)
      view.setUint8(offset + 14, 9) // First and only return.
      view.setUint8(offset + 15, 2) // Ground.
      const shade = Math.max(0, Math.min(1, (z + 200) / 3400))
      view.setUint16(offset + 20, Math.round(42 + shade * 173) * 257, true)
      view.setUint16(offset + 22, Math.round(111 + shade * 54) * 257, true)
      view.setUint16(offset + 24, Math.round(129 - shade * 59) * 257, true)
    }
  }
  view.setFloat64(179, end, true)
  view.setFloat64(187, start, true)
  view.setFloat64(195, end, true)
  view.setFloat64(203, start, true)
  view.setFloat64(211, high / 100, true)
  view.setFloat64(219, low / 100, true)
  return file
}
