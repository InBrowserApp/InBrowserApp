import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import ExampleGenerator from "./client"
import { generateExample, type GenerationResult } from "./core/generate"
import m from "./messages/en.json"

class TestWorker {
  static latest: TestWorker
  request!: string
  onmessage!: (event: MessageEvent<GenerationResult>) => void
  onerror!: () => void
  terminate = vi.fn()
  constructor() {
    TestWorker.latest = this
  }
  postMessage(request: TestWorker["request"]) {
    this.request = request
  }
  finish() {
    act(() =>
      this.onmessage(
        new MessageEvent("message", {
          data: generateExample(this.request, 42),
        })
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

function setup() {
  const { container } = render(<ExampleGenerator messages={m} />)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.input,
  })
  const button = (name: string) =>
    screen.getByRole<HTMLButtonElement>("button", { name })
  const enter = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const run = () => {
    fireEvent.click(button(m.generate))
    return TestWorker.latest
  }
  const open = (file?: File) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: file ? [file] : [] },
    })
  const output = () =>
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.output })
  return { input, button, enter, run, open, output }
}

it("generates the sample, displays validation, copies and downloads a usable JSON value", async () => {
  const { input, button, run, output } = setup()
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  const createUrl = vi.spyOn(URL, "createObjectURL")
  const download = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  expect(button(m.generate).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(input.value).toContain('"role"')
  const worker = run()
  expect(run()).toBe(worker)
  expect(screen.getByRole("status").textContent).toBe(m.generating)
  worker.finish()
  expect(screen.getByRole("status").textContent).toBe(m.valid)
  expect(["admin", "member"]).toContain(JSON.parse(output().value).role)
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(copy).toHaveBeenCalledWith(output().value)
  fireEvent.click(button(m.download))
  expect(download).toHaveBeenCalledOnce()
  expect(createUrl).toHaveBeenCalledWith(
    expect.objectContaining({ type: "application/json" })
  )

  fireEvent.click(button(m.clear))
  expect(input.value).toBe("")
  expect(screen.queryByRole("textbox", { name: m.output })).toBeNull()
})

it("keeps an invalid schema in the editor and ignores a request invalidated by editing", () => {
  const { input, enter, run, output } = setup()
  enter('{"type":}')
  run().finish()
  expect(screen.getByRole("alert").textContent).toContain(m.invalidJson)
  expect(input.value).toBe('{"type":}')
  enter('{"const":"stale"}')
  const stale = run()
  enter('{"const":"fresh"}')
  expect(stale.terminate).toHaveBeenCalledOnce()
  stale.finish()
  expect(screen.queryByRole("textbox", { name: m.output })).toBeNull()

  const failed = run()
  act(() => failed.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  run().finish()
  expect(output().value).toBe('"fresh"')
})

it("opens a schema file for editing and keeps it after a failed replacement", async () => {
  const { button, input, open, run, output } = setup()
  fireEvent.click(button(m.open))
  open()
  open(new File(['{"const":[1,2]}'], "order.schema.json"))
  await screen.findByText("order.schema.json")
  expect(input.value).toBe('{"const":[1,2]}')
  run().finish()
  expect(JSON.parse(output().value)).toEqual([1, 2])
  open(new File([new Uint8Array([0xff])], "bad.json"))
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(JSON.parse(output().value)).toEqual([1, 2])
})

it("skips whitespace input and shows a precise message for rounded numbers", () => {
  const { button, enter, run } = setup()
  enter("  ")
  expect(button(m.generate).disabled).toBe(true)
  enter('{"const":9007199254740993}')
  run().finish()
  expect(screen.getByRole("alert").textContent).toBe(
    m.numberPrecision.replace("{value}", "9007199254740993")
  )
})
