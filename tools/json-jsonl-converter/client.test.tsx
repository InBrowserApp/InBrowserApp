import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import JsonJsonlConverter from "./client"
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

  finish() {
    act(() =>
      this.onmessage(
        new MessageEvent("message", { data: convert(this.request) })
      )
    )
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
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: /input/ })
const output = () =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: /output/ })
const edit = (value: string) => fireEvent.change(input(), { target: { value } })

function setup() {
  const { container } = render(<JsonJsonlConverter lang="en" messages={m} />)
  return (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}

test("converts the example, then clears stale output while editing or switching", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  const save = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  setup()
  expect(button("Convert to JSONL").disabled).toBe(true)
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe(m.working)
  TestWorker.current.finish()
  expect(output().value).toBe(
    '{"id":101,"event":"open"}\n{"id":102,"event":"save"}\n'
  )
  expect(screen.getByRole("status").textContent).toBe("Records converted: 2")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(output().value)
  click(m.download)
  expect(save.mock.instances[0]).toHaveProperty("download", "converted.jsonl")
  click("JSON → JSONL")
  expect(output().value).toContain("save")
  const source = input().value
  click("JSONL → JSON")
  expect(input().value).toBe(source)
  expect(output().value).toBe("")
  click(m.clear)
  click(m.example)
  const stale = TestWorker.current
  edit("true\nfalse")
  stale.finish()
  expect(stale.terminate).toHaveBeenCalled()
  expect(output().value).toBe("")
  expect(button(m.download).disabled).toBe(true)
})

test("preserves malformed input and recovers from errors", () => {
  setup()
  edit("1\n2\n{")
  click("Convert to JSONL")
  TestWorker.current.finish()
  expect(screen.getByRole("alert").textContent).toContain("line 2")
  click("JSONL → JSON")
  click("Convert to JSON")
  TestWorker.current.finish()
  expect(screen.getByRole("alert").textContent).toContain("line 3")
  expect(input().value).toBe("1\n2\n{")
  expect(output().value).toBe("")
  edit("1\n2\n{}")
  click("Convert to JSON")
  act(() => TestWorker.current.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  click("Convert to JSON")
  TestWorker.current.finish()
  expect(screen.queryByRole("alert")).toBeNull()
  expect(JSON.parse(output().value)).toEqual([1, 2, {}])
})

test("uses the file extension, keeps the full download and rejects invalid UTF-8", async () => {
  const url = vi.spyOn(URL, "createObjectURL")
  const save = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  const open = setup()
  const source = '{"id":9007199254740993}\r\n'.repeat(2000)
  open(new File([source], "items.NDJSON"))
  await screen.findByText("items.NDJSON")
  TestWorker.current.finish()
  expect(screen.getByText(m.preview)).toBeTruthy()
  expect(output().value).toContain("9007199254740993")
  click(m.download)
  expect(save).toHaveBeenCalledOnce()
  const blob = url.mock.calls[0]![0] as Blob
  expect(blob.type).toBe("application/json;charset=utf-8")
  expect(JSON.parse(await blob.text())).toHaveLength(2000)
  open(new File(["[]"], "empty.json"))
  await screen.findByText("empty.json")
  TestWorker.current.finish()
  expect(screen.getByRole("status").textContent).toBe(m.zero)
  expect(button(m.copy).disabled).toBe(true)
  click(m.download)
  expect(url).toHaveBeenLastCalledWith(
    expect.objectContaining({
      size: 0,
      type: "application/x-ndjson;charset=utf-8",
    })
  )
  open(new File([new Uint8Array([0xfe])], "bad.json"))
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(input().value).toBe("[]")
  open(new File(["null"], "test.txt"))
  await screen.findByText("test.txt")
  TestWorker.current.finish()
  expect(output().value).toBe("null\n")
})

test("pasted blank lines give zero records and only code forces LTR order", () => {
  setup()
  click("JSONL → JSON")
  expect(button("Convert to JSON").disabled).toBe(true)
  expect(input().hasAttribute("dir")).toBe(false)
  expect(output().hasAttribute("dir")).toBe(false)
  edit(" \t\n\n")
  click("Convert to JSON")
  TestWorker.current.finish()
  expect(input().dir).toBe("ltr")
  expect(output().dir).toBe("ltr")
  expect(output().value).toBe("[]\n")
  expect(screen.getByRole("status").textContent).toBe("Records converted: 0")
})
