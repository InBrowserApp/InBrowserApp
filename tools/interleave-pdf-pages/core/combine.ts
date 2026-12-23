import { PDFDocument, degrees } from "pdf-lib"
import { pairs, type Side } from "./plan"

type Scan = Side & { file: File }
export type Request = { front: Scan; back: Scan; rotate: boolean }

export async function combine({ front, back, rotate }: Request) {
  const result = await PDFDocument.create()
  async function copy({ file, count }: Scan) {
    const source = await PDFDocument.load(await file.arrayBuffer())
    if (source.getPageCount() !== count) throw Error("Page count mismatch")
    return result.copyPages(source, source.getPageIndices())
  }
  const pages = [await copy(front), await copy(back)]
  for (const sheet of pairs(front, back).flat()) {
    if (!sheet) continue
    const page = pages[sheet.side]![sheet.index]!
    if (rotate && sheet.side === 1)
      page.setRotation(degrees((page.getRotation().angle + 180) % 360))
    result.addPage(page)
  }
  return new Blob([new Uint8Array(await result.save())], {
    type: "application/pdf",
  })
}
