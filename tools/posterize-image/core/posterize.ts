export function posterizeRows(source: ImageData, levels: number) {
  // Build one lookup table per slider change, shared by all three channels.
  const intervals = levels - 1
  const tones = Uint8Array.from({ length: 256 }, (_, value) => {
    const index = Math.round((value * intervals) / 255)
    return Math.round((index * 255) / intervals)
  })

  return (output: ImageData, top: number) => {
    const start = top * source.width * 4
    const data = output.data
    for (let i = 0; i < data.length; i += 4) {
      data[i] = tones[source.data[start + i]!]!
      data[i + 1] = tones[source.data[start + i + 1]!]!
      data[i + 2] = tones[source.data[start + i + 2]!]!
      data[i + 3] = source.data[start + i + 3]!
    }
  }
}
