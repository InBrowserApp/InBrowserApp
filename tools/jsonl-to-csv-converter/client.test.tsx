import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import JsonlToCsv from "./client"
import {
  convertJsonlToCsv,
  type ConversionOptions,
  type ConversionResult,
} from "./core/convert"
import messages from "./messages/en.json"

const m = {
  ...messages,
  output: messages.output.replace("{format}", "CSV"),
  copy: messages.copy.replace("{format}", "CSV"),
  download: messages.download.replace("{format}", "CSV"),
}

class ConversionWorker {
  static latest: ConversionWorker
  onmessage!: (event: MessageEvent<ConversionResult>) => void
  onerror!: () => void
  terminate = vi.fn()
  request!: { source: string; options: ConversionOptions }

  constructor() {
    ConversionWorker.latest = this
  }

  postMessage(request: ConversionWorker["request"]) {
    this.request = request
  }

  finish() {
    act(() =>
      this.onmessage(
        new MessageEvent("message", {
          data: convertJsonlToCsv(this.request.source, this.request.options),
        })
      )
    )
  }
}

beforeEach(() => vi.stubGlobal("Worker", ConversionWorker))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(<JsonlToCsv messages={messages} lang="en" />)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.input,
  })
  const button = (name: string) => screen.getByRole("button", { name })
  const enter = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const run = () => {
    fireEvent.click(button(m.convert))
    return ConversionWorker.latest
  }
  const open = (file: File | undefined) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: file ? [file] : [] },
    })
  const output = () =>
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.output })
  return { input, button, enter, run, open, output }
}

it("converts the example, copies it, and downloads the full result", async () => {
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  const createUrl = vi.spyOn(URL, "createObjectURL")
  const download = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  const { button, input, run, output } = setup()

  expect((button(m.convert) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(input.value).toContain('"event":"signup"')
  const worker = run()
  expect(screen.getByRole("status").textContent).toBe(m.working)
  expect(run()).toBe(worker)
  worker.finish()
  expect(screen.getByRole("status").textContent).toBe("Rows: 3 · Columns: 6")
  expect(output().value).toContain("id,event,email,tags,amount,device")

  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  expect(copy).toHaveBeenCalledWith(expect.stringContaining("29.50"))
  fireEvent.click(button(m.download))
  expect(createUrl).toHaveBeenCalledWith(expect.any(Blob))
  expect(download).toHaveBeenCalledOnce()

  fireEvent.change(screen.getByLabelText(m.delimiter), {
    target: { value: "\t" },
  })
  run().finish()
  const tabOutput = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: "TSV output",
  })
  expect(tabOutput.value).toContain("id\tevent\temail")
  fireEvent.click(button("Download TSV"))
  expect(createUrl).toHaveBeenLastCalledWith(
    expect.objectContaining({
      type: "text/tab-separated-values;charset=utf-8",
    })
  )

  fireEvent.click(button(m.clear))
  expect(input.value).toBe("")
  expect(screen.queryByRole("textbox", { name: m.output })).toBeNull()
})

it("keeps the input editable after failure and uses the updated options", () => {
  const { input, enter, run, output } = setup()
  const source = '{"id":1}\n{"id":}'
  enter(source)
  const worker = run()
  expect(worker.request.source).toBe(source)
  worker.finish()
  expect(screen.getByRole("alert").textContent).toContain("Line 2")
  expect(input.value).toContain('{"id":}')
  enter('{"id":1,"label":"=1+1"}\n{"id":2}')
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.change(screen.getByLabelText(m.delimiter), {
    target: { value: ";" },
  })
  fireEvent.click(screen.getByRole("checkbox", { name: m.escapeFormulas }))
  run().finish()
  expect(output().value.replaceAll("\r", "")).toBe("id;label\n1;=1+1\n2;")
})

it("imports and edits a local file, preserves the source on read failure, and ignores stale results", async () => {
  const { button, enter, input, open, run, output } = setup()
  fireEvent.click(button(m.openFile))
  open(undefined)
  open(new File(['{"id":9}'], "events.ndjson"))
  await screen.findByText("events.ndjson")
  expect(input.value).toBe('{"id":9}')
  const bad = new File(['{"text":"', new Uint8Array([0xe9]), '"}'], "bad.jsonl")
  open(bad)
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(input.value).toBe('{"id":9}')

  const stale = run()
  expect(stale.request.source).toBe('{"id":9}')
  enter('{"id":10}')
  expect(stale.terminate).toHaveBeenCalledOnce()
  stale.finish()
  expect(screen.queryByRole("textbox", { name: m.output })).toBeNull()

  const failed = run()
  act(() => failed.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  run().finish()
  expect(output().value).toContain("10")
})

it("labels a shortened preview while keeping the complete CSV available", async () => {
  const value = "x".repeat(40_000)
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  const { button, enter, run, output } = setup()
  enter(JSON.stringify({ value }))
  run().finish()
  expect(output().value.length).toBeLessThan(value.length)
  expect(
    screen.getByText(/Preview of the first 32,000 characters/)
  ).toBeTruthy()
  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  expect(copy).toHaveBeenCalledWith("value\r\n" + value)
})
