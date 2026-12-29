import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import CornellNotesTemplate from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup(lang = "en") {
  render(
    <CornellNotesTemplate lang={lang} messages={m} title="Cornell notes" />
  )
  return () => fireEvent.click(screen.getByRole("button", { name: m.download }))
}
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("updates the preview and downloads the selected page", async () => {
  const download = setup()
  const image = screen.getByRole("img")
  expect(image.getAttribute("aria-label")).toContain(m.left)
  select(m.paper, "letter")
  select(m.style, "grid")
  select(m.side, "right")
  expect(image.getAttribute("aria-label")).toBe(
    "Cornell notes preview · Grid · US Letter · Cue column · Right"
  )
  expect(image.getAttribute("viewBox")).toBe("0 0 215.9 279.4")
  download()
  const busy = screen.getByRole("button", { name: m.preparing })
  expect(busy.getAttribute("aria-busy")).toBe("true")
  expect(busy.getAttribute("aria-disabled")).toBe("true")
  expect(busy.getAttribute("aria-busy")).toBe("true")
  fireEvent.click(busy)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "cornell-notes-letter-grid-right.pdf"
    )
  )
  expect(downloadBlob).toHaveBeenCalledTimes(1)
})

test("leaves the download available after failure", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("unavailable")
  })
  const download = setup()
  const button = screen.getByRole("button")
  button.focus()
  download()
  expect(button.matches(":disabled")).toBe(false)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  expect(document.activeElement).toBe(button)
  download()
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(screen.queryByRole("alert")).toBeNull()
})

test("starts with cues on the right for RTL readers", () => {
  setup("he")
  expect(screen.getByRole("img").getAttribute("aria-label")).toContain(m.right)
})
