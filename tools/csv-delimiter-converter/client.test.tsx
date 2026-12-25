import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import CsvDelimiterConverter from "./client"
import { convert, type Request, type Result } from "./core/convert"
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
    const data = await convert(this.request)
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
function setup() {
  vi.useFakeTimers()
  return render(<CsvDelimiterConverter messages={m} lang="en" />)
}
function start() {
  act(() => vi.advanceTimersByTime(155))
  return TestWorker.current
}
afterEach(() => vi.useRealTimers())

test("handles quoted cells, physical blank lines, ragged rows and literal formula text", async () => {
  const source =
    'id;name;note\r\n001;"Lee, Sam";"a ""quote""\nand more"\r\n\r\n""\r\n=1+1;\r\n'
  expect(await convert({ source, from: "", to: "" })).toEqual({
    kind: "success",
    input: ";",
    output: ",",
    rows: 5,
    columns: 3,
    text: 'id,name,note\r\n001,"Lee, Sam","a ""quote""\nand more"\r\n\r\n""\r\n=1+1,\r\n',
  })
})
test("respects Excel hints, file encoding and explicit separators", async () => {
  const data = "\uFEFFsep=|\r\nid|name\r\n000|雪\r\n"
  const bytes = new Uint8Array(
    [...data].flatMap((v) => [v.charCodeAt(0) >> 8, v.charCodeAt(0) & 255])
  )
  const source = new File([bytes], "table.tsv")
  expect(await convert({ source, from: "", to: ";" })).toMatchObject({
    input: "|",
    text: "id;name\r\n000;雪\r\n",
  })
  expect(await convert({ source, from: ";", to: "," })).toMatchObject({
    columns: 1,
    text: '"id|name"\r\n"000|雪"\r\n',
  })
})
test("reports empty input, invalid encoding and unclosed quotes", async () => {
  expect(
    await convert({ source: new File([], "a.csv"), from: "", to: "" })
  ).toEqual({ kind: "noData" })
  for (const source of [
    '"unclosed',
    new File([new Uint8Array([255])], "a.csv"),
  ])
    expect(await convert({ source, from: ",", to: "" })).toEqual({
      kind: "invalid",
    })
})
test("updates automatic choices, switches output and cancels stale requests", async () => {
  setup()
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe(m.busy)
  await start().finish()
  expect(screen.getByLabelText(m.result)).toHaveProperty(
    "value",
    'ID,Name,Price\n001,"Lee, Sam","12,50"\n002,Rivera,"8,75"'
  )
  fireEvent.change(screen.getByLabelText(m.to), { target: { value: "|" } })
  await start().finish()
  expect(
    (screen.getByLabelText(m.result) as HTMLTextAreaElement).value
  ).toContain("ID|Name|Price")
  edit("x,y")
  const stale = start()
  click(m.clear)
  await stale.finish()
  expect(stale.terminate).toHaveBeenCalled()
  expect(button(m.copy).disabled).toBe(true)
  expect(input().value).toBe("")
})
test("copies full clipped results, handles errors and recovers", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  const download = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  setup()
  edit('"bad')
  await start().finish()
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  edit("a,b")
  const worker = start()
  act(() => worker.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  edit("id,qty\n" + "000,5\n".repeat(4000))
  await start().finish()
  expect(screen.getByText(m.preview)).toBeTruthy()
  await act(async () => click(m.copy))
  expect(write).toHaveBeenCalledWith("id\tqty\n" + "000\t5\n".repeat(4000))
  click("Download TSV")
  expect(download.mock.instances[0]).toHaveProperty(
    "download",
    "table-converted.tsv"
  )
})
test("opens and drops files, lets users correct a mistaken input delimiter", async () => {
  const { container } = setup()
  const download = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  const panel = input().parentElement!
  const file = new File(["a|b\n1|2"], "prices.tsv")
  const transfer = { files: [file], types: ["Files"] }
  expect(fireEvent.dragOver(panel, { dataTransfer: transfer })).toBe(false)
  expect(fireEvent.drop(panel, { dataTransfer: transfer })).toBe(false)
  await start().finish()
  expect(screen.getByText(m.single)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.from), { target: { value: "|" } })
  await start().finish()
  expect(screen.queryByText(m.single)).toBeNull()
  click("Download CSV")
  expect(download.mock.instances[0]).toHaveProperty(
    "download",
    "prices-converted.csv"
  )
  click(m.clear)
  expect(
    fireEvent.dragOver(panel, { dataTransfer: { types: ["text/plain"] } })
  ).toBe(true)
  expect(fireEvent.drop(panel, { dataTransfer: { files: [] } })).toBe(true)
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  await start().finish()
  expect(screen.getByText(file.name)).toBeTruthy()
})

test("favors pasted spreadsheet tabs over decimal commas and still honors overrides", async () => {
  const source = "1,2\t3,4\n5,6\t7,8"
  expect(await convert({ source, from: "", to: "" })).toMatchObject({
    input: "\t",
    columns: 2,
    text: '"1,2","3,4"\n"5,6","7,8"',
  })
  expect(await convert({ source, from: ",", to: ";" })).toMatchObject({
    input: ",",
    columns: 3,
  })
  expect(
    await convert({ source: 'a,"b\tc"\n1,2', from: "", to: "" })
  ).toMatchObject({ input: "," })
})

test("pasting and opening a CSV agree when a header tab precedes a quoted multiline cell", async () => {
  const source = 'id,comment\ttext\n1,"one\ntwo"\n2,OK'
  const pasted = await convert({ source, from: "", to: "" })
  expect(pasted).toMatchObject({
    input: ",",
    columns: 2,
    rows: 3,
    text: 'id\t"comment\ttext"\n1\t"one\ntwo"\n2\tOK',
  })
  expect(
    await convert({ source: new File([source], "a.csv"), from: "", to: "" })
  ).toEqual(pasted)
  for (const value of [
    "a,b\tc\n1,2",
    "a,b\tc\n1,2\t3\t4",
    "sep=,\na,b\tc\n1,2\t3",
  ])
    expect(await convert({ source: value, from: "", to: "" })).toMatchObject({
      input: ",",
    })
})
