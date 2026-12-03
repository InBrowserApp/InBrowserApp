import { strToU8, unzipSync } from "fflate"
import { PDFDocument } from "pdf-lib"
import { describe, expect, it } from "vitest"

import { indexName, isNumberFormat, numberRanges, rangeIndex } from "./batch"
import { countPages, createArchive, createExamples, stampOrigin } from "./pdf"

const format = { prefix: "CASE-", suffix: "-A", start: 8, digits: 2 }

describe("continuous Bates numbering", () => {
  it("continues across file boundaries, including when padding is exceeded", () => {
    const ranges = numberRanges(
      [
        { name: "Same.pdf", pages: 2 },
        { name: "Same.pdf", pages: 3 },
      ],
      { ...format, start: 98 }
    )
    expect(ranges).toMatchObject([
      { first: "CASE-98-A", last: "CASE-99-A", outputName: "1-Same-bates.pdf" },
      {
        first: "CASE-100-A",
        last: "CASE-102-A",
        outputName: "2-Same-bates.pdf",
      },
    ])
    expect(
      numberRanges([{ name: "A.pdf", pages: 2 }], {
        ...format,
        start: Number.MAX_SAFE_INTEGER,
      })
    ).toBeNull()
    expect(isNumberFormat({ ...format, prefix: "案件-" })).toBe(false)
    expect(isNumberFormat(format)).toBe(true)
  })

  it("keeps both ASCII and multibyte filenames extractable", () => {
    const names = [`${"a".repeat(251)}.pdf`, `${"漢".repeat(83)}.pdf`]
    const ranges = numberRanges(
      names.map((name) => ({ name, pages: 1 })),
      format
    )!
    expect(ranges.map(({ name }) => name)).toEqual(names)
    expect(ranges[0]?.outputName).toBe(`1-${"a".repeat(243)}-bates.pdf`)
    expect(ranges[1]?.outputName).toBe(`2-${"漢".repeat(81)}-bates.pdf`)
    expect(ranges.map(({ outputName }) => strToU8(outputName).length)).toEqual([
      255, 255,
    ])
    expect(rangeIndex(ranges)).toContain(names[1])
  })

  it("keeps Unicode and quoting in the index and escapes spreadsheet formulas", () => {
    const [range] = numberRanges([{ name: '=作業,"A".pdf', pages: 1 }], format)!
    const csv = rangeIndex([range!])
    expect(
      csv.startsWith(
        "\uFEFFOriginal file,Numbered file,Pages,First Bates,Last Bates"
      )
    ).toBe(true)
    expect(csv).toContain(`"'=作業,""A"".pdf"`)
    expect(csv).toContain("1,CASE-08-A,CASE-08-A")
  })

  it("writes separate numbered PDFs and the matching range index into the ZIP", async () => {
    const examples = await createExamples()
    const ranges = numberRanges(
      await Promise.all(
        examples.map(async (file) => ({
          name: file.name,
          pages: await countPages(file),
        }))
      ),
      format
    )!
    const archive = unzipSync(
      await createArchive(examples, ranges, format, "bottomRight")
    )
    expect(Object.keys(archive)).toEqual(
      ranges.map(({ outputName }) => outputName).concat(indexName)
    )
    for (const { outputName, pages } of ranges) {
      const pdf = await PDFDocument.load(archive[outputName]!)
      expect(pdf.getPageCount()).toBe(pages)
    }
    expect(archive[indexName]).toEqual(strToU8(rangeIndex(ranges)))
  })

  it("maps the visible stamp coordinates through page-box offsets and rotations", () => {
    const area = { x: 10, y: 20, width: 200, height: 300 }
    expect(
      [0, 90, 180, 270].map((angle) => stampOrigin(area, 50, 70, angle))
    ).toEqual([
      { x: 60, y: 90 },
      { x: 140, y: 70 },
      { x: 160, y: 250 },
      { x: 80, y: 270 },
    ])
  })
})
