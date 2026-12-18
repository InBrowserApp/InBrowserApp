import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, test, vi, expect } from "vitest"
import Client from "./client"
import { convert, type Request, type Result } from "./core/tcsv"
import m from "./messages/en.json"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
beforeEach(() => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (event: MessageEvent<Result>) => void
      postMessage(data: Request) {
        this.onmessage(new MessageEvent("message", { data: convert(data) }))
      }
      terminate() {}
    }
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
const button = (name: string) => screen.getByRole("button", { name })
const area = () => screen.getByRole("textbox")
const edit = (value: string) => fireEvent.change(area(), { target: { value } })
const open = (file: File) =>
  fireEvent.change(document.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
test("disables stale exports and downloads the selected table with a UTF-8 BOM", async () => {
  render(<Client messages={m} />)
  fireEvent.click(button(m.example))
  await screen.findByText(m.tea)
  edit('<table></table><table id="demo"><tr><td>=12</table>')
  expect(button(m.download)).toHaveProperty("disabled", true)
  await screen.findByText(m.emptyTable)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  await screen.findByText(m.protected)
  edit('<table></table><table id="demo"><tr><td>=13</table>')
  await screen.findByText(m.protected)
  expect(screen.getByRole("combobox")).toHaveProperty("value", "1")
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("table.csv")
  expect([...new Uint8Array(await blob.arrayBuffer()).slice(0, 3)]).toEqual([
    239, 187, 191,
  ])
  expect(await blob.text()).toContain('"\'=13"')
  fireEvent.click(button(m.clear))
  expect(area()).toHaveProperty("value", "")
})
test("uses rich clipboard HTML at the caret and leaves ordinary text paste alone", async () => {
  render(<Client messages={m} />)
  const paste = (html: string) =>
    fireEvent.paste(area(), { clipboardData: { getData: () => html } })
  expect(paste("hello")).toBe(true)
  edit("before OLD after")
  ;(area() as HTMLTextAreaElement).setSelectionRange(7, 10)
  const html = "<table>" + "<tr><td>A".repeat(11) + "</table>"
  expect(paste(html)).toBe(false)
  expect(area()).toHaveProperty("value", "before " + html + " after")
  await screen.findByText(m.partial)
  expect(screen.getAllByRole("row")).toHaveLength(10)
})
test("reads UTF-8 and handles size, decoding and worker errors", async () => {
  render(<Client messages={m} />)
  open(new File(["<table><tr><td>京都"], "page.html"))
  await screen.findByText("京都")
  open(new File([new Uint8Array([255])], "bad.html"))
  await screen.findByText(m.readError)
  open(new File(["中".repeat(90000)], "big.html"))
  await screen.findByText(m.large)
  edit("中".repeat(90000))
  expect(screen.getByText(m.large)).toBeTruthy()
  vi.stubGlobal("Worker", undefined)
  edit("test")
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.error)
  )
})
