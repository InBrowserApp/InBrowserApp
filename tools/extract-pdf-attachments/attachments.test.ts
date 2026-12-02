import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { PDFArray, PDFDict, PDFDocument, PDFName, PDFRawStream } from "pdf-lib"
import { expect, test } from "vitest"
import { extractAttachments } from "./attachments"

const signal = () => new AbortController().signal
const sample = join(import.meta.dirname, "sample-attachments.pdf")

test("keeps Unicode names and payloads, and combines references to the same file", async () => {
  const source = new File([await readFile(sample)], "example.pdf")
  const result = await extractAttachments(source, signal())
  if ("error" in result) throw new Error(result.error)
  expect(result.unreadable).toBe(0)
  const { attachments } = result
  expect(attachments.map(({ file }) => file.name)).toEqual([
    "电子发票.xml",
    "电子发票 (2).xml",
    "配送記録.csv",
    "Entrega · 合同.zip",
    "empty.txt",
  ])
  expect(attachments[0]).toMatchObject({ document: true, pages: [1] })
  expect(attachments[1]).toMatchObject({ document: true, pages: [] })
  expect(attachments[2]).toMatchObject({ document: true, pages: [1] })
  expect(attachments[3]).toMatchObject({ document: false, pages: [2] })
  expect(await attachments[0]!.file.text()).toContain('id="INV-0247"')
  expect(await attachments[1]!.file.text()).toContain('id="INV-0248"')
  expect(await attachments[2]!.file.text()).toBe(
    "delivery-date,box-count\n2026-10-09,8\n"
  )
  expect(
    new Uint8Array(await attachments[3]!.file.slice(0, 4).arrayBuffer())
  ).toEqual(new Uint8Array([80, 75, 3, 4]))
  expect(attachments[4]!.file.size).toBe(0)
})

test("walks name-tree children, cleans download names, and counts unreadable streams", async () => {
  const original = await PDFDocument.create()
  original.addPage()
  await original.attach(new Uint8Array([0, 255, 128]), "../AUX.bin")
  await original.attach(new Uint8Array([42]), "unreadable.bin")
  const pdf = await PDFDocument.load(await original.save())
  const namesKey = PDFName.of("Names")
  const embeddedKey = PDFName.of("EmbeddedFiles")
  const names = pdf.catalog.lookup(namesKey, PDFDict)
  const leaf = names.lookup(embeddedKey, PDFDict)
  names.set(
    embeddedKey,
    pdf.context.obj({ Kids: [pdf.context.register(leaf)] })
  )
  const fileSpecs = leaf.lookup(namesKey, PDFArray)
  const broken = fileSpecs.lookup(3, PDFDict).lookup(PDFName.of("EF"), PDFDict)
  const stream = broken.lookup(PDFName.of("F"))
  if (!(stream instanceof PDFRawStream)) throw new Error("Missing stream")
  stream.dict.set(PDFName.of("Filter"), PDFName.of("Unknown"))
  const result = await extractAttachments(
    new File([Uint8Array.from(await pdf.save())], "split.pdf"),
    signal()
  )
  if ("error" in result) throw new Error(result.error)
  expect(result.unreadable).toBe(1)
  expect(result.attachments.map(({ file }) => file.name)).toEqual(["_AUX.bin"])
  expect(
    new Uint8Array(await result.attachments[0]!.file.arrayBuffer())
  ).toEqual(new Uint8Array([0, 255, 128]))
})
