import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { openEmail } from "@workspace/email"
import { parseMime } from "@workspace/email/mime"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { collect, csvFile } from "./core/export"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/email", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/email")>()),
  openEmail: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mocked(openEmail).mockImplementation(async (file) =>
  parseMime(new Uint8Array(await file.arrayBuffer()), "EML")
)
afterEach(cleanup)
const mail = (headers: string, name = "mail.eml") =>
  new File([headers + "\r\n\r\nprivate body"], name)
test("exports only message metadata with CSV quoting and formula escaping", async () => {
  const files = [
    mail(
      "Subject: =1+1\r\nBcc: secret@example.org\r\nCc: one@example.org\r\nDate: bad",
      " +1.eml"
    ),
    mail('Subject: Café, "hello"'),
    mail("From: a@example.org"),
    mail("To: b@example.org"),
    mail("MIME-Version: 1.0\r\nCc: c@example.org"),
    mail("MIME-Version: 1.0"),
    mail("", "skip.zip"),
  ]
  const { rows, skipped } = await collect(
    files,
    new AbortController().signal,
    m,
    vi.fn()
  )
  expect(rows).toHaveLength(5)
  expect(skipped.map((s) => s.reason)).toEqual(["invalid", "unsupported"])
  const text = await csvFile(rows, m).text()
  expect(text).toContain("'=1+1")
  expect(text).toContain("' +1.eml")
  expect(text).toContain('"Café, ""hello"""')
  expect(text).toContain(m.partial)
  expect(text).not.toMatch(/secret|private body/)
})
test("summarizes attachments and flags incomplete records", async () => {
  const email = await parseMime(
    new Uint8Array(await mail("From: a@example.org").arrayBuffer()),
    "EML"
  )
  vi.mocked(openEmail)
    .mockResolvedValueOnce({
      ...email,
      subject: "Quote; final; =1+1",
      notices: ["attachmentError"],
      attachments: [
        {
          name: "quote.pdf",
          type: "application/pdf",
          size: 0,
          kind: "attachment",
        },
        {
          name: "@SUM.pdf",
          kind: "attachment",
          size: 1,
          type: "application/pdf",
        },
      ],
    })
    .mockResolvedValueOnce({ ...email, notices: ["partial"] })
  const { rows } = await collect(
    [mail(""), mail("")],
    new AbortController().signal,
    m,
    vi.fn()
  )
  expect(rows[0]).toMatchObject({
    names: "quote.pdf; @SUM.pdf",
    count: 2,
    note: m.partial,
  })
  const text = await csvFile(rows, m).text()
  expect(text).toContain("Quote; final;' =1+1")
  expect(text).toContain("quote.pdf;' @SUM.pdf")
  expect(rows[1]?.note).toBe(m.partial)
})
test("loads examples, downloads and clears", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(await screen.findByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "emails.csv")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByText(m.download)).toBeNull()
})
test("cancels a pending read and allows a replacement", async () => {
  vi.mocked(openEmail).mockImplementationOnce(
    (_, signal) =>
      new Promise((_, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason))
      )
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.cancel))
  fireEvent.change(container.querySelector("input")!, {
    target: {
      files: [mail(""), ...Array(11).fill(mail("From: a@example.org"))],
    },
  })
  await screen.findByText(m.preview)
  expect(screen.getByRole("alert").textContent).toBe("Skipped files: 1")
  expect(screen.getByText(/No readable message headers/)).toBeTruthy()
  expect(screen.getAllByText("a@example.org")).toHaveLength(10)
})
