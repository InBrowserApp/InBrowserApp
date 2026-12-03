import { readPsd, type Layer } from "ag-psd"

export type Size = { width: number; height: number }
type LayerRow = { id: number; name: string; hidden: boolean }
export type PixelLayer = LayerRow & { size: Size }
export type LayerInfo =
  | (LayerRow & { children: LayerInfo[] })
  | PixelLayer
  | LayerRow

export function readDesign(data: ArrayBuffer) {
  // PSD and PSB have the same magic bytes but different version fields.
  if (data.byteLength < 6 || new DataView(data).getUint16(4) !== 1) {
    throw new Error("Expected a PSD document")
  }
  const psd = readPsd(data, {
    useRawData: true,
    skipThumbnail: true,
    skipLinkedFilesData: true,
  })
  const exportable = new Map<number, Layer>()
  let id = 0

  function describe(layers: Layer[]): LayerInfo[] {
    // PSD stores siblings bottom-first. The panel reads from the top down.
    return [...layers].reverse().map((layer) => {
      const row: LayerRow = {
        id: ++id,
        name: layer.name?.trim() ?? "",
        hidden: Boolean(layer.hidden),
      }
      if (layer.children) return { ...row, children: describe(layer.children) }
      const width = (layer.right ?? 0) - (layer.left ?? 0)
      const height = (layer.bottom ?? 0) - (layer.top ?? 0)
      if (
        width <= 0 ||
        height <= 0 ||
        !layer.rawData?.channels.some(({ id, data }) => id >= 0 && data?.length)
      ) {
        return row
      }
      exportable.set(row.id, layer)
      return { ...row, size: { width, height } }
    })
  }

  return { psd, layers: describe(psd.children ?? []), exportable }
}
