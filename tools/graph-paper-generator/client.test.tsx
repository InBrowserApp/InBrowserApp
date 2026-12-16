import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import GraphPaperGenerator from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup() {
  render(<GraphPaperGenerator messages={m} title="Graph paper" />)
  return () => fireEvent.click(screen.getByRole("button", { name: m.download }))
}
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("updates the preview and downloads the selected page", async () => {
  const download = setup()
  const image = screen.getByRole("img", { name: m.preview })
  expect(image.querySelectorAll("line")).toHaveLength(95)
  select(m.paper, "letter")
  select(m.style, "dots")
  select(m.spacing, "1/4")
  select(m.color, "blue")
  expect(image.querySelectorAll("line")).toHaveLength(0)
  expect(image.querySelectorAll("use")).toHaveLength(41)
  download()
  expect(screen.getByText(m.preparing)).toBeTruthy()
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "graph-paper-letter-dots-1-4in-blue.pdf"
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
