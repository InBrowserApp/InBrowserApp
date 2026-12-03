import { PDFDocument } from "pdf-lib"
import { describe, expect, it, vi } from "vitest"
import {
  labelsToPdf,
  outsideLabel,
  readZplFile,
  renderLabels,
  sample,
} from "./render-labels"

const { renderZpl } = vi.hoisted(() => ({ renderZpl: vi.fn() }))
vi.mock("zplr/web", () => ({ renderZpl }))

const dimensions = { width: 288, height: 432 }
const oneDot = new Blob(
  [
    Uint8Array.from(
      atob(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII="
      ),
      (character) => character.charCodeAt(0)
    ),
  ],
  { type: "image/png" }
)
const barcode = {
  type: "barcode" as const,
  sourceSpan: { start: 0, end: 10 },
  x: 700,
  y: 20,
  width: 130,
  height: 40,
}

describe("ZPL viewer", () => {
  it("fits ZPL dots to the selected metric media size and flags a clipped barcode", async () => {
    renderZpl.mockResolvedValueOnce({
      labels: [
        {
          canvas: { toBlob: (done: (blob: Blob) => void) => done(oneDot) },
          highlightRegions: [barcode],
        },
      ],
      diagnostics: [{ severity: "warning" }],
    })

    await expect(
      renderLabels(sample, "101.6", "152.4", "mm", 203)
    ).resolves.toEqual({
      labels: [{ image: oneDot, clipped: true }],
      pageSize: {
        width: expect.closeTo(dimensions.width),
        height: expect.closeTo(dimensions.height),
      },
      hasWarnings: true,
    })
    expect(renderZpl).toHaveBeenCalledWith(sample, {
      width: 812,
      height: 1218,
      printDensity: 8,
    })
  })

  it("handles elements touching the label, rotated content, and circles", () => {
    const sourceSpan = barcode.sourceSpan
    expect(outsideLabel(barcode, 830, 60)).toBe(false)
    expect(
      outsideLabel({ type: "origin", sourceSpan, x: 900, y: 60 }, 830, 60)
    ).toBe(false)
    expect(outsideLabel({ ...barcode, x: -2 }, 830, 60)).toBe(true)
    expect(outsideLabel({ ...barcode, y: 21 }, 830, 60)).toBe(true)
    expect(
      outsideLabel(
        { type: "circle", sourceSpan, x: 15, y: 15, radius: 15 },
        30,
        30
      )
    ).toBe(false)
    expect(
      outsideLabel(
        { type: "circle", sourceSpan, x: 15, y: 14, radius: 15 },
        30,
        30
      )
    ).toBe(true)
  })

  it("returns actionable failures for invalid media, empty jobs, and incomplete rendering", async () => {
    await expect(renderLabels(sample, "", "6", "in", 203)).resolves.toEqual({
      error: "sizeError",
    })
    await expect(
      renderLabels(sample, "4", "Infinity", "in", 203)
    ).resolves.toEqual({ error: "sizeError" })
    renderZpl.mockResolvedValueOnce({ labels: [], diagnostics: [] })
    await expect(renderLabels("hello", "4", "6", "in", 300)).resolves.toEqual({
      error: "noLabels",
    })
    renderZpl.mockResolvedValueOnce({
      labels: [{}],
      diagnostics: [{ severity: "error" }],
    })
    await expect(renderLabels(sample, "4", "6", "in", 600)).resolves.toEqual({
      error: "renderError",
    })
  })

  it("opens UTF-8 labels and preserves non-UTF-8 binary graphics", async () => {
    const text = "^XA^CI28^FDÉtiquette^FS^XZ"
    await expect(readZplFile(new File([text], "label.zpl"))).resolves.toBe(text)
    const prefix = "^XA^FO100,100^GFB,1,1,1,"
    const suffix = "^FS^XZ"
    const binary = new File([prefix, Uint8Array.of(255), suffix], "graphic.zpl")
    await expect(readZplFile(binary)).resolves.toBe(prefix + "ÿ" + suffix)
  })

  it("keeps a usable preview when a logo is stored on the printer", async () => {
    renderZpl.mockResolvedValueOnce({
      labels: [
        {
          canvas: { toBlob: (done: (blob: Blob) => void) => done(oneDot) },
          highlightRegions: [],
        },
      ],
      diagnostics: [{ severity: "error", code: "MISSING_GRAPHIC_RESOURCE" }],
    })
    await expect(
      renderLabels(
        "^XA^FO20,20^XGR:LOGO.GRF,1,1^FS^FO20,40^FDGOOD^FS^XZ",
        "4",
        "6",
        "in",
        203
      )
    ).resolves.toEqual({
      labels: [{ image: oneDot, clipped: false }],
      pageSize: dimensions,
      hasWarnings: true,
    })
  })

  it("exports every label as a PDF page at the selected physical size", async () => {
    const pdf = await labelsToPdf(
      [
        { image: oneDot, clipped: false },
        { image: oneDot, clipped: true },
      ],
      dimensions
    )
    expect(pdf.type).toBe("application/pdf")
    const document = await PDFDocument.load(await pdf.arrayBuffer())
    expect(document.getPages().map((page) => page.getSize())).toEqual([
      dimensions,
      dimensions,
    ])
  })
})
