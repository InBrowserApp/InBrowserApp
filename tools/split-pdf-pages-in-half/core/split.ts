import { PDFDocument, PDFName, type PDFPage } from "pdf-lib"

export type Order = "left" | "right" | "top" | "bottom"
export type Request = {
  file: File
  count: number
  whole: number[]
  order: Order
  percent: number
}

// The reader shows the intersection of the crop and media boxes.
function interval(start: number, size: number, crop: number, length: number) {
  const lo = Math.min(start, start + size),
    hi = Math.max(start, start + size)
  const a = Math.max(lo, Math.min(crop, crop + length))
  const b = Math.min(hi, Math.max(crop, crop + length))
  return { lo, hi, a, b }
}
function divide(page: PDFPage, order: Order, percent: number) {
  const box = page.getMediaBox(),
    crop = page.getCropBox()
  const x = interval(box.x, box.width, crop.x, crop.width)
  const y = interval(box.y, box.height, crop.y, crop.height)
  const clipped = x.b > x.a && y.b > y.a
  const left = clipped ? x.a : x.lo,
    right = clipped ? x.b : x.hi
  const bottom = clipped ? y.a : y.lo,
    top = clipped ? y.b : y.hi
  // Screen right follows +x, +y, -x, -y for successive quarter turns.
  // Screen down follows the same sequence starting at -y.
  const horizontal = order === "top" || order === "bottom"
  const turn =
    (((page.getRotation().angle / 90) % 4) + 4 + (horizontal ? 3 : 0)) % 4
  const fraction = turn >= 2 ? 1 - percent / 100 : percent / 100
  const width = right - left,
    height = top - bottom
  const dx = width * fraction,
    dy = height * fraction
  const halves =
    turn % 2 === 0
      ? ([
          [left, bottom, dx, height],
          [left + dx, bottom, width - dx, height],
        ] as const)
      : ([
          [left, bottom, width, dy],
          [left, bottom + dy, width, height - dy],
        ] as const)
  const reverse = order === "right" || order === "bottom"
  const inverted = turn >= 2
  return reverse !== inverted ? ([halves[1], halves[0]] as const) : halves
}

export async function split({ file, count, whole, order, percent }: Request) {
  const source = await PDFDocument.load(await file.arrayBuffer())
  if (source.getPageCount() !== count) throw Error("Page count mismatch")
  const result = await PDFDocument.create()
  const plan = source.getPages().flatMap((page, index) => {
    const boxes = whole.includes(index) ? [null] : divide(page, order, percent)
    return boxes.map((box) => ({ index, box }))
  })
  const pages = await result.copyPages(
    source,
    plan.map((item) => item.index)
  )
  pages.forEach((page, i) => {
    const { box } = plan[i]!
    if (box) {
      page.setMediaBox(...box)
      page.setCropBox(...box)
      for (const name of ["TrimBox", "ArtBox", "BleedBox"])
        page.node.delete(PDFName.of(name))
    }
    result.addPage(page)
  })
  return new Blob([new Uint8Array(await result.save())], {
    type: "application/pdf",
  })
}
