// @vitest-environment node

import { openReader } from "@workspace/pdf-reader"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { degrees, PDFDocument, PDFName, PDFNumber } from "pdf-lib"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { expect, test, vi } from "vitest"
import { openAnnotator } from "./annotator"

vi.mock("@workspace/pdf-reader", () => ({ openReader: vi.fn() }))
vi.mock("@workspace/pdf-reader/editing", () => ({ openEditablePdf: vi.fn() }))
vi.mock("pdfjs-dist", async () => import("pdfjs-dist/legacy/build/pdf.mjs"))

test("edits a custom-unit page in raw coordinates and preserves its original PDF units", async () => {
  const source = await PDFDocument.create()
  source.addPage([320, 480])
  const second = source.addPage([360, 550])
  const unit = PDFName.of("UserUnit")
  second.node.set(unit, PDFNumber.of(2.5))
  second.setRotation(degrees(270))
  second.setCropBox(30, 25, 290, 490)
  const bytes = new Uint8Array(await source.save())
  const loading = getDocument({ data: bytes.slice(), verbosity: 0 })
  try {
    const pdf = await loading.promise
    expect((await pdf.getPage(2)).getViewport({ scale: 1 }).width).toBe(1225)
    vi.mocked(openEditablePdf).mockResolvedValue(pdf)
    vi.mocked(openReader).mockResolvedValue({
      editor: { commit: vi.fn() },
    } as unknown as Awaited<ReturnType<typeof openReader>>)
    const { signal } = new AbortController()
    const editor = await openAnnotator({
      file: new File([bytes], "plan.pdf"),
      container: {} as HTMLDivElement,
      signal,
      beforeMount: vi.fn(),
      onView: vi.fn(),
      onMarks: vi.fn(),
      onSettings: vi.fn(),
      onRenderError: vi.fn(),
    })
    expect((await pdf.getPage(1)).getViewport({ scale: 1 }).width).toBe(320)
    expect((await pdf.getPage(2)).getViewport({ scale: 1 }).width).toBe(490)
    const saved = await PDFDocument.load(await editor.save(signal))
    expect(saved.getPage(1).node.lookup(unit, PDFNumber).asNumber()).toBe(2.5)
    expect(saved.getPage(1).getRotation().angle).toBe(270)
  } finally {
    await loading.destroy()
  }
})
