import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import type { Reply } from "./worker"
import Client from "./client"
import m from "./messages/en.json"

class BrowserWorker {
  static latest: BrowserWorker
  onmessage: ((event: { data: Reply }) => void) | undefined
  onerror: (() => void) | undefined
  postMessage = vi.fn<(file: File) => void>()
  terminate = vi.fn()

  constructor() {
    BrowserWorker.latest = this
  }

  reply(data: Reply) {
    act(() => this.onmessage?.({ data }))
  }
}

const copy = vi.fn()
beforeEach(() => {
  vi.stubGlobal("Worker", BrowserWorker)
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText: copy } })
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:txt")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
function open(name = "한글.HWPX") {
  fireEvent.change(screen.getByLabelText(m.open, { selector: "input" }), {
    target: { files: [new File(["doc"], name)] },
  })
  return BrowserWorker.latest
}
it("previews, copies and downloads a UTF-8 TXT file then clears it", async () => {
  render(<Client messages={m} />)
  expect(screen.getByText(m.drop)).toBeTruthy()
  const worker = open()
  expect(screen.getByText(m.loading)).toBeTruthy()
  const text = "한글과 English —\n18.4"
  worker.reply({ text })
  expect(screen.getByRole("textbox", { name: m.output })).toHaveProperty(
    "value",
    text
  )
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(
    screen.getByRole("link", { name: m.download }).getAttribute("download")
  ).toBe("한글.txt")
  const blob = vi.mocked(URL.createObjectURL).mock.calls[0]![0] as Blob
  expect(blob.type).toBe("text/plain;charset=utf-8")
  expect(await blob.text()).toBe(text)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByRole("button", { name: m.copied })
  expect(copy).toHaveBeenCalledWith(text)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.queryByRole("textbox")).toBeNull()
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:txt")
})
it("cancels stale jobs and recovers from an invalid file or worker failure", () => {
  render(<Client messages={m} />)
  open("bad.zip")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  const first = open("a.hwp")
  const second = open("b.hwpx")
  first.reply({ text: "old" })
  expect(screen.queryByRole("textbox")).toBeNull()
  second.reply({ error: "noText" })
  expect(screen.getByText(m.noText)).toBeTruthy()
  const third = open()
  act(() => third.onerror?.())
  expect(screen.getByText(m.engineUnavailable)).toBeTruthy()
  const last = open()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(last.terminate).toHaveBeenCalledOnce()
})
