export type TraceOptions =
  | { mode: "color"; detail: number }
  | { mode: "monochrome"; threshold: number }

export type Dimensions = { width: number; height: number }
export type TraceRequest = {
  pixels: ImageData
  original: Dimensions
  options: TraceOptions
}
export type TraceResponse = { svg: string | null } | { failed: true }

export function sampleSize({ width, height }: Dimensions): Dimensions {
  // Keep a large bitmap within the working set of the tracing engine.
  const scale = Math.min(
    1,
    3072 / Math.max(width, height),
    Math.sqrt(3_000_000 / (width * height))
  )
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

export function preparePixels(
  { data, width, height }: Pick<ImageData, "data" | "width" | "height">,
  options: TraceOptions
) {
  const rgba = new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
  if (options.mode === "monochrome") {
    const threshold = options.threshold * 10000
    for (let i = 0; i < rgba.length; i += 4) {
      const luminance =
        rgba[i]! * 2126 + rgba[i + 1]! * 7152 + rgba[i + 2]! * 722
      // VTracer traces the dark pixels. Transparent pixels should stay open.
      rgba[i] = rgba[i + 3]! >= 128 && luminance < threshold ? 0 : 255
    }
    return { rgba, width, height, top: 0 }
  }

  let opaque = 0
  for (let i = 3; i < rgba.length; i += 4) {
    rgba[i] = rgba[i]! < 128 ? 0 : 255
    if (rgba[i] === 255) opaque++
  }
  if (opaque === 0) return null
  if (opaque === width * height) return { rgba, width, height, top: 0 }

  // VTracer detects alpha by checking a few rows. A clear first row ensures
  // that small interior holes are keyed even when none of those rows cross it.
  const padded = new Uint8Array((height + 1) * width * 4)
  padded.set(rgba, width * 4)
  return { rgba: padded, width, height: height + 1, top: 1 }
}

export function traceConfig(options: TraceOptions) {
  const detail = options.mode === "color" ? options.detail : 3
  return {
    binary: options.mode === "monochrome",
    mode: "polygon",
    hierarchical: "stacked",
    cornerThreshold: 60,
    lengthThreshold: 4,
    maxIterations: 10,
    spliceThreshold: 45,
    filterSpeckle:
      options.mode === "color" ? [48, 24, 12, 6, 2][detail - 1] : 2,
    // This binding passes the number of discarded channel bits to the engine.
    colorPrecision: 5 - detail,
    layerDifference: 28 - detail * 4,
    pathPrecision: 2,
  }
}

export function finishTrace(
  svg: string,
  sample: Dimensions & { top: number },
  original: Dimensions
): string | null {
  // A filtered speck can leave a move-only path, which has no visible fill.
  if (!/<path d="[^"]*L[^"]*L/.test(svg)) return null
  return svg.replace(
    /<svg\b[^>]*>/,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${original.width}" height="${original.height}" viewBox="0 ${sample.top} ${sample.width} ${sample.height - sample.top}" preserveAspectRatio="none">`
  )
}
