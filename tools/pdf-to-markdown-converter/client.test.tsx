import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

const convert = vi.hoisted(() => vi.fn())
vi.mock("./convert", () => ({ convert }))
const upload = (name = "Notes.PDF", type = "") =>
  fireEvent.change(screen.getByLabelText(m.open, { selector: "input" }), {
    target: { files: [new File(["data"], name, { type })] },
  })
beforeEach(() => {
  vi.resetAllMocks()
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:markdown")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("previews the source, lists skipped pages and toggles page comments in the download", async () => {
  convert.mockImplementationOnce(async (_file, _signal, progress) => {
    progress(1, 3)
    return { pages: ["# Hi", "", "Notes"], skipped: [2] }
  })
  render(<Client lang="en" messages={m} />)
  expect(screen.getByText(m.drop)).toBeTruthy()
  upload()
  expect(screen.getByText(m.opening)).toBeTruthy()
  await screen.findByText(m.skipped.replace("{pages}", "2"))
  expect(screen.getByRole("textbox")).toHaveProperty("value", "# Hi\n\nNotes\n")
  fireEvent.click(screen.getByRole("checkbox", { name: m.markers }))
  const download = screen.getByRole("link", { name: m.download })
  expect(download.getAttribute("download")).toBe("Notes.md")
  const blob = vi.mocked(URL.createObjectURL).mock.calls.at(-1)![0] as Blob
  expect(await blob.text()).toContain("<!-- page: 3 -->\n\nNotes")
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.queryByRole("textbox")).toBeNull()
})
it("explains protected, damaged and image-only files and allows a retry", async () => {
  render(<Client lang="en" messages={m} />)
  upload("bad.png")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  for (const [name, message] of [
    ["PasswordException", m.protected],
    ["InvalidPDFException", m.invalid],
    ["Other", m.processingError],
  ] as const) {
    convert.mockRejectedValueOnce(Object.assign(new Error(), { name }))
    upload()
    await screen.findByText(message)
  }
  convert.mockRejectedValueOnce("bad")
  upload()
  await screen.findByText(m.processingError)
  convert.mockResolvedValueOnce({ pages: [""], skipped: [1] })
  upload()
  await screen.findByText(m.noText)
  expect(screen.queryByRole("link")).toBeNull()
})
it("ignores a stale result and aborts the pending file on unmount", async () => {
  let finish!: (value: unknown) => void
  const pending = new Promise((resolve) => {
    finish = resolve
  })
  convert
    .mockReturnValueOnce(pending)
    .mockResolvedValueOnce({ pages: ["new"], skipped: [] })
  const view = render(<Client lang="en" messages={m} />)
  upload()
  await waitFor(() => expect(convert).toHaveBeenCalledOnce())
  upload("new", "application/pdf")
  await screen.findByRole("textbox")
  await act(async () => finish({ pages: ["old"], skipped: [] }))
  expect(screen.getByRole("textbox")).toHaveProperty("value", "new\n")
  let fail!: (error: Error) => void
  const last = new Promise((_, reject) => {
    fail = reject
  })
  convert.mockReturnValueOnce(last)
  upload()
  await waitFor(() => expect(convert).toHaveBeenCalledTimes(3))
  view.unmount()
  await act(async () => fail(new Error("late")))
  expect(convert.mock.calls[2]![1].aborted).toBe(true)
})
