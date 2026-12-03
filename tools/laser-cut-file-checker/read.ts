import type { Vertex } from "@workspace/svg-drawing/viewport"

export type CuttingDrawing = {
  paths: readonly (readonly Vertex[])[]
  millimetersPerUnit?: number
  omitted: boolean
}

export async function openDrawing(
  file: File
): Promise<CuttingDrawing | undefined> {
  if (/\.dxf$/i.test(file.name)) {
    const { readCuttingGeometry } =
      await import("@workspace/dxf-drawing/reader")
    const drawing = await readCuttingGeometry(file)
    return drawing.paths.length ? drawing : undefined
  }

  if (!/\.svg$/i.test(file.name)) throw new Error("Unsupported drawing format")
  const [{ readDrawing }, source] = await Promise.all([
    import("@workspace/svg-drawing/outlines"),
    file.text(),
  ])
  const drawing = readDrawing(source)
  if (!drawing) return undefined
  return {
    paths: drawing.outlines.map(({ vertices, closed }) =>
      closed ? [...vertices, vertices[0]!] : vertices
    ),
    millimetersPerUnit: 1,
    omitted: drawing.skipped,
  }
}
