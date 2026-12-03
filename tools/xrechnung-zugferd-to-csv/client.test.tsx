// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { exampleXml } from "@workspace/e-invoice/example"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("starts with an example and keeps a full CSV when a mixed upload exceeds the preview", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(
    await screen.findByRole("heading", { name: "Invoices ready (2)" })
  ).toBeTruthy()
  expect(
    within(screen.getByRole("table")).getByText("95.20", {
      exact: true,
      selector: "td:nth-child(9) bdi",
    })
  ).toBeTruthy()
  const files = Array.from(
    { length: 9 },
    (_, index) => new File([exampleXml], `batch-${index}.xml`)
  )
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [...files, new File(["<invoice"], "bad.xml")] },
  })
  expect(
    await screen.findByRole("heading", { name: "Invoices ready (9)" })
  ).toBeTruthy()
  expect(
    screen.getByText(
      "Showing the first 8 of 9 invoices. The CSV includes them all."
    )
  ).toBeTruthy()
  expect(screen.getByText("bad.xml")).toBeTruthy()
  expect(screen.getByText(m.invalid)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  expect(downloadBlob).toHaveBeenCalledTimes(1)
  const [csv, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("invoices.csv")
  expect(await csv.text()).toContain("batch-8.xml")
})

it("shows failure reasons and omits download when the batch has no readable invoices", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["<note/>"], "notes.xml")] },
  })
  expect(
    (await screen.findByText(m.unsupported)).closest("details")?.open
  ).toBe(true)
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
})
