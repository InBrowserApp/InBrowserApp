import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import CsvTransposer from "./client"
import { transpose, type Request, type Result } from "./core/transpose"
import m from "./messages/en.json"

class TestWorker {
  static current: TestWorker
  request!: Request
  onmessage!: (event: MessageEvent<Result>) => void
  onerror!: () => void
  terminate = vi.fn()
  postMessage(request: Request) {
    TestWorker.current = this
    this.request = request
  }
  async finish() {
    const data = await transpose(this.request)
    act(() => this.onmessage(new MessageEvent("message", { data })))
  }
}
beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const input = () =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.source })
const edit = (value: string) => fireEvent.change(input(), { target: { value } })
const separator = (value: string) =>
  fireEvent.change(screen.getByRole("combobox", { name: m.separator }), {
    target: { value },
  })
function setup() {
  return render(<CsvTransposer lang="en" messages={m} />)
}

test("runs the example, copies a spreadsheet-ready table and clears stale results", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  setup()
  expect(button(m.transpose).disabled).toBe(true)
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe(m.busy)
  await TestWorker.current.finish()
  expect(input().value).toBe(m.items)
  expect(screen.getByRole("status").textContent).toContain("3 × 4 → 4 × 3")
  expect(screen.getAllByRole("cell")).toHaveLength(12)
  click(m.copyData)
  await screen.findByText(m.dataCopied)
  expect(write).toHaveBeenCalledWith(
    "Product\tTea\tCoffee\r\nJan\t18\t24\r\nFeb\t21\t19\r\nMar\t16\t25"
  )
  edit("1,2")
  expect(button(m.copyData).disabled).toBe(true)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.transpose)
  const stale = TestWorker.current
  click(m.clear)
  await stale.finish()
  expect(stale.terminate).toHaveBeenCalled()
  expect(input().value).toBe("")
  expect(screen.queryByRole("table")).toBeNull()
})

test("opening and dropping files runs immediately, with separator correction and download", async () => {
  const save = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  const { container } = setup()
  const file = new File(["a,b\nc,d"], "values.csv")
  const panel = input().parentElement!
  const transfer = { files: [file], types: ["Files"] }
  expect(fireEvent.dragOver(panel, { dataTransfer: transfer })).toBe(false)
  expect(fireEvent.drop(panel, { dataTransfer: transfer })).toBe(false)
  await TestWorker.current.finish()
  expect(screen.getByText(file.name)).toBeTruthy()
  expect(screen.queryByRole("button", { name: m.transpose })).toBeNull()
  click("Download CSV")
  expect(save.mock.instances[0]).toHaveProperty(
    "download",
    "values-transposed.csv"
  )
  separator("\t")
  await TestWorker.current.finish()
  expect(screen.getAllByRole("cell")).toHaveLength(2)
  expect(button("Download TSV").disabled).toBe(false)
  click(m.clear)
  expect(
    fireEvent.dragOver(panel, { dataTransfer: { types: ["text/plain"] } })
  ).toBe(true)
  expect(fireEvent.drop(panel, { dataTransfer: { files: [] } })).toBe(true)
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  await TestWorker.current.finish()
  expect(screen.getAllByRole("cell")).toHaveLength(4)
})

test("keeps the full data when the preview is clipped", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  setup()
  const value = "A".repeat(159) + "🌍"
  edit(value + "\n001\n=1+1")
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.getByText(m.preview)).toBeTruthy()
  expect(screen.getByRole("table").textContent).toContain("A".repeat(159) + "…")
  click(m.copyData)
  await screen.findByText(m.dataCopied)
  expect(write).toHaveBeenCalledWith(value + "\t'001\t'=1+1")
  edit("1,2,3,4,5,6,7,8,9")
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.getAllByRole("row")).toHaveLength(8)
  edit("a\n".repeat(9))
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.getAllByRole("cell")).toHaveLength(8)
})

test("leaves the source available for correction after a parse or worker error", async () => {
  setup()
  separator(",")
  edit('"unclosed')
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(input().value).toBe('"unclosed')
  edit("x,".repeat(1000) + "1\n" + "2\n".repeat(999))
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.getByRole("alert").textContent).toContain("1,000,000")
  edit("a,b")
  click(m.transpose)
  act(() => TestWorker.current.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  click(m.transpose)
  await TestWorker.current.finish()
  expect(screen.queryByRole("alert")).toBeNull()
})
