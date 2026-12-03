// @vitest-environment jsdom
import { exampleXml } from "@workspace/e-invoice/example"
import { expect, it, vi } from "vitest"
import { exampleFiles } from "../example"
import messages from "../messages/en.json"
import { batchCsv, readBatch } from "./batch"

it("exports UBL and CII documents, reports failed inputs, and keeps duplicate numbers", async () => {
  const files = [
    ...exampleFiles(),
    new File(["<invalid"], "broken.xml"),
    new File(
      [
        exampleXml.replace(
          '<cbc:PayableAmount currencyID="EUR">159.40</cbc:PayableAmount>',
          ""
        ),
      ],
      'bookkeeping, "copy".xml'
    ),
  ]
  const progress = vi.fn()
  const batch = await readBatch(files, new AbortController().signal, progress)
  expect(progress.mock.calls).toEqual([[1], [2], [3], [4]])
  expect(batch.skipped).toEqual([{ source: "broken.xml", error: "invalid" }])
  expect(
    batch.rows.map(({ number, documentType }) => [number, documentType])
  ).toEqual([
    ["RE-2026-0042", "invoice"],
    ["GS-2026-0153", "creditNote"],
    ["RE-2026-0042", "invoice"],
  ])
  const bytes = new Uint8Array(
    await batchCsv(batch.rows, messages).arrayBuffer()
  )
  expect(Array.from(bytes.slice(0, 3))).toEqual([239, 187, 191])
  expect(new TextDecoder().decode(bytes).split("\r\n")).toEqual([
    "Invoice number,Invoice date,Supplier,Document type,Currency,Net total,VAT total,Gross total,Amount due,Source file",
    "RE-2026-0042,2026-11-12,Linden Bürobedarf GmbH,Invoice,EUR,180.00,29.40,209.40,159.40,xrechnung-0042.xml",
    "GS-2026-0153,2026-11-18,Rhein Lichttechnik GmbH,Credit note,EUR,80.00,15.20,95.20,95.20,zugferd-credit-0153.xml",
    'RE-2026-0042,2026-11-12,Linden Bürobedarf GmbH,Invoice,EUR,180.00,29.40,209.40,,"bookkeeping, ""copy"".xml"',
    "",
  ])
})

it("stops after a batch is replaced while a file is being read", async () => {
  const controller = new AbortController()
  const progress = vi.fn(() => controller.abort())
  const files = exampleFiles()
  expect(await readBatch(files, controller.signal, progress)).toEqual({
    rows: [],
    skipped: [],
  })
  expect(await readBatch(files, controller.signal, progress)).toEqual({
    rows: [],
    skipped: [],
  })
  expect(progress).toHaveBeenCalledExactlyOnceWith(1)
})
