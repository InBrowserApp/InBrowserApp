import { PDFDocument, PDFName, PDFNumber } from "pdf-lib"
import { describe, expect, it } from "vitest"

import { EncryptedPrintPdfError, mmPerInch, pageFindings } from "./measurements"
import { createExamplePdf, inspectPdf } from "./pdf"

const mmPerPoint = mmPerInch / 72

describe("PDF bleed and trim measurements", () => {
  it("flags a short edge and a different finished size independently", async () => {
    const pages = await inspectPdf(await createExamplePdf())
    const reference = pages[0]?.boxes?.TrimBox
    expect(reference?.width).toBeCloseTo(210)
    expect(reference?.height).toBeCloseTo(297)
    expect(pages.map((page) => pageFindings(page, reference, 3))).toEqual([
      [],
      ["shortBleed"],
      ["differentSize"],
    ])
    expect(pageFindings(pages[1]!, reference, 1)).toEqual([])
  })

  it("flags a bleed measurement just below the selected minimum", async () => {
    const document = await PDFDocument.create()
    const page = document.addPage([100, 100])
    page.setTrimBox(10, 10, 80, 80)
    page.setBleedBox(0, 0, 100, 90 + (2.992 * 72) / mmPerInch)

    const [checkedPage] = await inspectPdf(await document.save())
    expect(pageFindings(checkedPage!, undefined, 3)).toEqual(["shortBleed"])
  })

  it("identifies an encrypted file before inspecting its pages", async () => {
    const document = await PDFDocument.create()
    document.addPage()
    document.context.trailerInfo.Encrypt = document.context.register(
      document.context.obj({ Filter: "Standard" })
    )

    await expect(inspectPdf(await document.save())).rejects.toBeInstanceOf(
      EncryptedPrintPdfError
    )
  })

  it("assigns physical dimensions and edge names after clockwise rotation", async () => {
    const document = await PDFDocument.create()
    for (const rotation of [0, 90, 180, -90]) {
      const page = document.addPage([120, 160])
      page.setTrimBox(10, 20, 80, 100)
      page.setBleedBox(9, 18, 84, 106)
      page.node.set(PDFName.Rotate, PDFNumber.of(rotation))
      page.node.set(PDFName.of("UserUnit"), PDFNumber.of(2))
    }
    const pages = await inspectPdf(await document.save())
    const expected = [
      [4, 3, 2, 1],
      [1, 4, 3, 2],
      [2, 1, 4, 3],
      [3, 2, 1, 4],
    ]
    for (const [index, page] of pages.entries()) {
      expect(page.boxes?.TrimBox.width).toBeCloseTo(
        (index % 2 === 0 ? 160 : 200) * mmPerPoint
      )
      expect(page.boxes?.TrimBox.height).toBeCloseTo(
        (index % 2 === 0 ? 200 : 160) * mmPerPoint
      )
      expect(
        page.boxes &&
          Object.values(page.bleed).map((value) =>
            Math.round(value / (2 * mmPerPoint))
          )
      ).toEqual(expected[index])
    }
  })

  it("reports inherited crop and media defaults without calling them defined print boxes", async () => {
    const document = await PDFDocument.create()
    const cropped = document.addPage([200, 300])
    const inherited = document.addPage([200, 300])
    const noCrop = document.addPage([300, 400])
    cropped.setCropBox(5, 10, 180, 280)
    const crop = cropped.node.get(PDFName.CropBox)!
    const parent = inherited.node.Parent()!
    parent.set(PDFName.CropBox, crop)
    noCrop.setCropBox(0, 0, 300, 400)
    noCrop.node.set(PDFName.TrimBox, document.context.obj(null))

    const [first, second, third] = await inspectPdf(await document.save())
    expect(first?.boxes?.TrimBox).toMatchObject({ defined: false })
    expect(second?.boxes?.TrimBox).toEqual(first?.boxes?.TrimBox)
    expect(second?.boxes?.CropBox.defined).toBe(true)
    expect(third?.boxes?.TrimBox.width).toBeCloseTo(300 * mmPerPoint)
    expect(pageFindings(first!, undefined, 3)).toEqual([
      "missingTrim",
      "missingBleed",
    ])

    parent.delete(PDFName.CropBox)
    noCrop.node.delete(PDFName.CropBox)
    const withoutCrop = (await inspectPdf(await document.save()))[2]!
    expect(withoutCrop.boxes?.TrimBox.width).toBeCloseTo(300 * mmPerPoint)
    expect(withoutCrop.boxes?.CropBox.defined).toBe(false)
  })

  it("flags invalid pages and declared boxes that cross physical boundaries", async () => {
    const document = await PDFDocument.create()
    const outside = document.addPage([100, 100])
    outside.setTrimBox(5, 5, 90, 90)
    outside.setBleedBox(-5, 10, 110, 80)
    const malformed = document.addPage([100, 100])
    malformed.node.set(PDFName.TrimBox, document.context.obj([1, 2, "Bad", 4]))
    const zeroScale = document.addPage([100, 100])
    zeroScale.node.set(PDFName.of("UserUnit"), PDFNumber.of(0))
    const equal = document.addPage([100, 100])
    equal.setBleedBox(0, 0, 100, 100)
    equal.setTrimBox(0, 0, 100, 100)

    const [first, second, third, fourth] = await inspectPdf(
      await document.save()
    )
    expect(pageFindings(first!, undefined, 3)).toEqual([
      "outsideMedia",
      "outsideBleed",
    ])
    expect(pageFindings(second!, undefined, 3)).toEqual(["invalidBox"])
    expect(pageFindings(third!, undefined, 3)).toEqual(["invalidBox"])
    expect(pageFindings(fourth!, undefined, 0)).toEqual([])
  })
})
