// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import { openInvoice } from "./open"
import { exampleXml } from "../example"

const mock = vi.hoisted(() => ({
  open: vi.fn(),
  getAttachments: vi.fn(),
  getAttachmentContent: vi.fn(),
  destroy: vi.fn(),
}))

vi.mock("@workspace/pdf-reader/document", () => ({
  openPdfDocument: mock.open,
}))

const encode = (body: string) => new TextEncoder().encode(body)
const makeFile = (body: string, name: string, type = "") => {
  const file = new File([body], name, { type })
  Object.defineProperty(file, "arrayBuffer", {
    value: async () => encode(body).buffer,
  })
  return file
}
const read = (file: File) => openInvoice(file, new AbortController().signal)

beforeEach(() => {
  vi.resetAllMocks()
  mock.open.mockImplementation(() => ({
    promise: Promise.resolve(mock),
    destroy: mock.destroy,
  }))
})

describe("opening invoices", () => {
  it("opens XML from an extension, MIME type or file contents", async () => {
    for (const file of [
      makeFile(
        exampleXml.replace("<cbc:ID>RE-", "<!-- %PDF-1.7 --><cbc:ID>RE-"),
        "invoice.XML"
      ),
      makeFile(exampleXml, "part", "text/xml"),
      makeFile(exampleXml, "invoice"),
    ]) {
      expect(await read(file)).toMatchObject({
        invoice: { number: "RE-2026-0042" },
        pdf: false,
      })
    }
    expect(mock.open).not.toHaveBeenCalled()
  })

  it("distinguishes an unsupported file from invalid invoice XML", async () => {
    expect(await read(makeFile("plain", "file.txt"))).toEqual({
      error: "unsupported",
    })
    expect(await read(makeFile("<root/>", "other.xml"))).toEqual({
      error: "unsupported",
    })
    expect(await read(makeFile("<Invoice>", "broken.xml"))).toEqual({
      error: "invalid",
    })
  })

  it("looks only at XML attachments, preferring an invoice attachment name", async () => {
    mock.getAttachments.mockResolvedValue(
      new Map([
        ["primary", { filename: "photo.jpg" }],
        ["alpha", { filename: "document.xml" }],
        ["zeta", { filename: "zugferd-invoice.xml" }],
        ["factur-x.xml", { filename: "attachment" }],
        ["unknown.xml", { filename: "unrecognized" }],
        ["final.xml", { filename: "converted.xml" }],
      ])
    )
    mock.getAttachmentContent
      .mockResolvedValueOnce(encode("<broken"))
      .mockResolvedValueOnce(null)
      .mockRejectedValueOnce(new Error("Unreadable attachment"))
      .mockResolvedValueOnce(encode("<other/>"))
      .mockResolvedValueOnce(encode(exampleXml))
    expect(await read(makeFile("%PDF-1.7", "invoice"))).toMatchObject({
      invoice: { number: "RE-2026-0042" },
      pdf: true,
    })
    expect(mock.getAttachmentContent.mock.calls.map(([id]) => id)).toEqual([
      "zeta",
      "factur-x.xml",
      "alpha",
      "unknown.xml",
      "final.xml",
    ])
    expect(mock.destroy).toHaveBeenCalledOnce()
  })

  it("handles plain, protected, and unreadable PDFs and releases the document", async () => {
    mock.getAttachments.mockResolvedValueOnce(null)
    expect(await read(makeFile("pdf", "invoice.pdf"))).toEqual({
      error: "missingXml",
    })
    mock.open.mockImplementationOnce(() => ({
      promise: Promise.reject(
        Object.assign(new Error(), { name: "PasswordException" })
      ),
      destroy: mock.destroy,
    }))
    expect(await read(makeFile("pdf", "invoice", "application/pdf"))).toEqual({
      error: "protectedPdf",
    })
    mock.getAttachments.mockRejectedValueOnce(new Error())
    expect(await read(makeFile("%PDF-1.7", "damaged.pdf"))).toEqual({
      error: "invalid",
    })
    expect(mock.destroy).toHaveBeenCalledTimes(3)
  })

  it("stops after a file read is superseded", async () => {
    const controller = new AbortController()
    const reading = openInvoice(
      makeFile("%PDF-1.7", "old.pdf"),
      controller.signal
    )
    controller.abort()
    expect(await reading).toEqual({ error: "invalid" })
    expect(mock.open).not.toHaveBeenCalled()
  })
})
