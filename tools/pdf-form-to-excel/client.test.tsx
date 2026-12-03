import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import PdfFormsToExcel from "./client"
import { readForm } from "./core/read-form"
import { exportWorkbook } from "./core/workbook"
import m from "./messages/en.json"
import type { PdfResult } from "./types"

vi.mock("./core/read-form", () => ({ readForm: vi.fn() }))
vi.mock("./core/workbook", { spy: true })
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = (name: string) => new File([], name, { type: "application/pdf" })
const button = (name: string) => screen.getByRole("button", { name })

test("previews a mixed batch, reports omitted files, and downloads the workbook", async () => {
  vi.mocked(readForm)
    .mockResolvedValueOnce({
      state: "ready",
      fields: new Map<string, string | boolean>([
        ["Vendor", "Aster Labs"],
        ["Approved", true],
        ["Archived", false],
      ]),
    })
    .mockResolvedValueOnce({ state: "noFields" })
    .mockResolvedValueOnce({ state: "xfa" })
    .mockResolvedValueOnce({ state: "unreadable" })
    .mockResolvedValueOnce({
      state: "ready",
      fields: new Map(
        Array.from({ length: 21 }, (_, i) => [`Field ${i}`, `Value ${i}`])
      ),
    })
  const { container } = render(<PdfFormsToExcel lang="en" messages={m} />)
  expect(button(m.choose)).toBeTruthy()
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  expect(input.multiple).toBe(true)
  fireEvent.change(input, {
    target: {
      files: [
        file("north.pdf"),
        file("scan.pdf"),
        file("xfa.pdf"),
        file("locked.pdf"),
      ],
    },
  })
  expect(await screen.findByText(m.unreadable)).toBeTruthy()
  expect(screen.getByText("Aster Labs")).toBeTruthy()
  expect(screen.getByText(m.checked)).toBeTruthy()
  expect(screen.getByText(m.unchecked)).toBeTruthy()
  expect(screen.getByText(m.noFields)).toBeTruthy()
  expect(screen.getByText(m.xfa)).toBeTruthy()
  fireEvent.click(button("Remove scan.pdf"))
  expect(screen.queryByText("scan.pdf")).toBeNull()

  fireEvent.change(input, { target: { files: [file("south.pdf")] } })
  await screen.findByText(/Preview shows the first 2 rows/)
  const blob = new Blob()
  vi.mocked(exportWorkbook)
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce(blob)
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.exportError)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "pdf-form-responses.xlsx")
  )
})

test("omits a pending file removed before it finishes reading", async () => {
  let resolvePending!: (result: PdfResult) => void
  const pending = new Promise<PdfResult>((resolve) => {
    resolvePending = resolve
  })
  vi.mocked(readForm).mockReturnValueOnce(pending)
  const { container } = render(<PdfFormsToExcel lang="en" messages={m} />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  fireEvent.change(input, { target: { files: [file("remove.pdf")] } })
  fireEvent.click(button("Remove remove.pdf"))
  await act(async () => {
    resolvePending({ state: "ready", fields: new Map([["ID", "001"]]) })
    await pending
  })
  expect(button(m.choose)).toBeTruthy()
  expect(screen.queryByText("001")).toBeNull()
})
