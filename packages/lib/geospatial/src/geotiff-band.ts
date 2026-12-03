import type { GeoTIFFImage } from "geotiff"

function previewSpans(source: number, target: number, block: number) {
  const positions = Array.from({ length: target }, (_, index) =>
    Math.min(Math.round((index * source) / target), source - 1)
  )
  const spans: { first: number; end: number }[] = []
  for (let first = 0; first < target;) {
    const limit = (Math.floor(positions[first]! / block) + 1) * block
    let end = first + 1
    while (end < target && positions[end]! < limit) end++
    spans.push({ first, end })
    first = end
  }
  return { positions, spans }
}

export async function previewBand(
  image: GeoTIFFImage,
  band: number,
  width: number,
  height: number
) {
  const sourceWidth = image.getWidth()
  const sourceHeight = image.getHeight()
  if (sourceWidth * sourceHeight <= 4_000_000) {
    return image.readRasters({
      width,
      height,
      samples: [band],
      interleave: true,
    })
  }

  // readRasters resizes after decoding its entire source window. Read one block
  // at a time when the TIFF has no small overview so peak memory stays bounded.
  const x = previewSpans(sourceWidth, width, image.getTileWidth())
  const y = previewSpans(sourceHeight, height, image.getTileHeight())
  const output = image.getArrayForSample(band, width * height)
  for (const rows of y.spans) {
    const top = y.positions[rows.first]!
    const bottom = y.positions[rows.end - 1]! + 1
    for (const cols of x.spans) {
      const left = x.positions[cols.first]!
      const right = x.positions[cols.end - 1]! + 1
      const samples = await image.readRasters({
        window: [left, top, right, bottom],
        samples: [band],
        interleave: true,
      })
      for (let row = rows.first; row < rows.end; row++) {
        const offset = (y.positions[row]! - top) * (right - left) - left
        for (let col = cols.first; col < cols.end; col++) {
          output[row * width + col] = samples[offset + x.positions[col]!]!
        }
      }
    }
  }
  return output
}
