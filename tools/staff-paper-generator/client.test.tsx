import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import StaffPaperGenerator from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup() {
  render(<StaffPaperGenerator lang="en" messages={m} title="Staff paper" />)
  return () => fireEvent.click(screen.getByRole("button", { name: m.download }))
}
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("updates the preview and downloads the selected page", async () => {
  const download = setup()
  const image = screen.getByRole("img", {
    name: "Staff paper preview · Blank staff · A4 · 2 mm",
  })
  expect(image.querySelectorAll("line")).toHaveLength(50)
  select(m.paper, "letter")
  select(m.style, "piano")
  select(m.spacing, "1.5")
  select(m.bars, "4")
  expect(image.querySelectorAll("line")).toHaveLength(90)
  expect(image.getAttribute("aria-label")).toBe(
    "Staff paper preview · Piano grand staff · US Letter · 1.5 mm"
  )
  expect(image.querySelectorAll("path")).toHaveLength(18)
  download()
  expect(screen.getByText(m.preparing)).toBeTruthy()
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "staff-paper-letter-piano-1.5mm-4.pdf"
    )
  )
})
test("leaves the download available after failure", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("unavailable")
  })
  const download = setup()
  download()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  download()
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(screen.queryByRole("alert")).toBeNull()
})
