export type Layout = "match" | "wide"
export type Picture = { data: string; width: number; height: number }

export function slideSize(layout: Layout, ratio: number) {
  const aspect = layout === "wide" ? 16 / 9 : Math.min(5, Math.max(0.2, ratio))
  const width = (40 / 3) * Math.min(1, aspect)
  return { width, height: width / aspect }
}
function fit(
  slide: { width: number; height: number },
  width: number,
  height: number
) {
  const scale = Math.min(slide.width / width, slide.height / height)
  const w = width * scale,
    h = height * scale
  return { x: (slide.width - w) / 2, y: (slide.height - h) / 2, w, h }
}
export function pictureBytes(data: string) {
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0
  return ((data.length - data.indexOf(",") - 1) * 3) / 4 - padding
}

export async function writeDeck(
  pages: Picture[],
  layout: Layout,
  slideLabel: (page: number, total: number) => string
) {
  const { default: PptxGenJS } = await import("pptxgenjs")
  const pptx = new PptxGenJS()
  const first = pages[0]!
  const slide = slideSize(layout, first.width / first.height)
  pptx.defineLayout({ name: "Pictures", ...slide })
  pptx.layout = "Pictures"
  for (const [index, { data, width, height }] of pages.entries()) {
    pptx.addSlide().addImage({
      data,
      altText: slideLabel(index + 1, pages.length),
      ...fit(slide, width, height),
    })
  }
  const blob = (await pptx.write({ outputType: "blob" })) as Blob

  return { file: blob, ratio: slide.width / slide.height }
}
