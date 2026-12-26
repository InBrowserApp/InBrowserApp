import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
const workers: FakeWorker[] = []
class FakeWorker {
  onmessage!: (event: { data: unknown }) => void
  onerror!: () => void
  terminate = vi.fn()
  postMessage() {
    workers.push(this)
  }
}
function upload(name: string) {
  fireEvent.change(screen.getByLabelText(m.open, { selector: "input" }), {
    target: { files: [new File(["doc"], name)] },
  })
  return workers.at(-1)!
}
beforeEach(() => {
  vi.stubGlobal("Worker", FakeWorker)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:txt")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  workers.length = 0
})
test("exports UTF-8 with the original stem and discards replies after replacement or close", async () => {
  render(<Client lang="en" messages={m} />)
  const old = upload("old.docx")
  screen.getByText(m.converting)
  const next = upload("paper.v2.DOCX")
  expect(old.terminate).toHaveBeenCalled()
  act(() => old.onmessage({ data: { text: "obsolete" } }))
  expect(screen.queryByRole("link")).toBeNull()
  const text = "中文 <script>literal</script>\n\tCafé"
  act(() =>
    next.onmessage({
      data: {
        text,
        blob: new Blob([text], { type: "text/plain;charset=utf-8" }),
      },
    })
  )
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe(text)
  expect(screen.getByRole("link").getAttribute("download")).toBe("paper.v2.txt")
  const blob = vi.mocked(URL.createObjectURL).mock.calls[0]![0] as Blob
  expect(blob.type).toBe("text/plain;charset=utf-8")
  expect(await blob.text()).toBe(text)
  const pending = upload("third.docx")
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(pending.terminate).toHaveBeenCalled()
  act(() => pending.onmessage({ data: { text: "late" } }))
  screen.getByText(m.drop)
  expect(screen.queryByRole("textbox")).toBeNull()
})
test("reports conversion and worker failures", () => {
  render(<Client lang="en" messages={m} />)
  const file = upload("bad.docx")
  act(() => file.onmessage({ data: { error: "invalid" } }))
  screen.getByText(m.invalid)
  const other = upload("next.docx")
  act(() => other.onerror())
  screen.getByText(m.engineUnavailable)
})
