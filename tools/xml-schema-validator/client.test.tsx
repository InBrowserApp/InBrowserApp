import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import XmlSchemaValidator from "./client"
import { validateXmlSchema } from "./core/validate"
import m from "./messages/en.json"
import type { ValidationState } from "./results"

class TestWorker {
  static latest: TestWorker
  request!: { xml: string; xsd: string; files: File[] }
  onmessage!: (event: MessageEvent<ValidationState>) => void
  onerror!: () => void
  terminate = vi.fn()
  constructor() {
    TestWorker.latest = this
  }
  postMessage(request: TestWorker["request"]) {
    this.request = request
  }
  finish(result?: ValidationState) {
    act(() =>
      this.onmessage(
        new MessageEvent("message", {
          data:
            result ?? validateXmlSchema({ ...this.request, dependencies: [] }),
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
  const { container } = render(<XmlSchemaValidator messages={m} lang="en" />)
  const input = (name: string) =>
    screen.getByRole<HTMLTextAreaElement>("textbox", { name })
  const button = (name: string) =>
    screen.getByRole<HTMLButtonElement>("button", { name })
  const enter = (name: string, value: string) =>
    fireEvent.change(input(name), { target: { value } })
  const run = () => {
    fireEvent.click(button(m.validate))
    return TestWorker.latest
  }
  const open = (index: number, files: File[]) =>
    fireEvent.change(container.querySelectorAll('input[type="file"]')[index]!, {
      target: { files },
    })
  return { input, button, enter, run, open }
}

it("loads the example and shows the source location after an edit fails validation", () => {
  const { input, button, enter, run } = setup()
  expect(button(m.validate).disabled).toBe(true)
  fireEvent.click(button(m.example))
  const worker = run()
  expect(run()).toBe(worker)
  expect(screen.getByRole("status").textContent).toBe(m.validating)
  worker.finish()
  expect(screen.getByRole("status").textContent).toBe(m.valid)

  enter(m.xml, input(m.xml).value.replace("49.50", "unknown"))
  run().finish()
  expect(screen.getByRole("status").textContent).toBe(m.mismatch)
  expect(screen.getByText("Line 4")).toBeTruthy()
  expect(screen.getByText("document.xml")).toBeTruthy()
  expect(screen.getByText(/not a valid value/)).toBeTruthy()

  enter(m.xml, "<invoice>unclosed")
  run().finish()
  expect(screen.getByRole("status").textContent).toBe(m.invalidXml)
  expect(screen.getByText(/Line 1, column/)).toBeTruthy()
})

it("loads local inputs, preserves them after unreadable replacements, and ignores stale work", async () => {
  const { button, enter, input, open, run } = setup()
  const openButtons = screen.getAllByRole("button", { name: m.open })
  fireEvent.click(openButtons[0]!)
  open(0, [])
  open(0, [new File(["<price>1</price>"], "invoice.xml")])
  open(1, [new File(["<bad>"], "invoice.xsd")])
  await screen.findByText("invoice.xml")
  await screen.findByText("invoice.xsd")
  expect(input(m.xml).value).toBe("<price>1</price>")
  expect(input(m.xsd).value).toBe("<bad>")
  run().finish()
  expect(screen.getByRole("status").textContent).toBe(m.invalidSchema)

  open(0, [new File([new Uint8Array([0xff])], "invalid.xml")])
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(input(m.xml).value).toBe("<price>1</price>")

  fireEvent.click(button(m.clear))
  expect(input(m.xml).value).toBe("")
  expect(input(m.xsd).value).toBe("")
  fireEvent.click(button(m.example))
  const stale = run()
  enter(m.xml, "<root />")
  expect(stale.terminate).toHaveBeenCalledOnce()
  stale.finish()
  expect(screen.getByRole("status").textContent).toBe(m.empty)

  const failure = run()
  act(() => failure.onerror())
  expect(screen.getByRole("status").textContent).toBe(m.failed)
})

it("passes dependency files to the worker and invalidates the result when they change", () => {
  const { button, open, run } = setup()
  fireEvent.click(button(m.example))
  const summary = screen.getByText(m.dependencies)
  summary.parentElement!.setAttribute("open", "")
  fireEvent.click(button(m.addDependencies))
  open(2, [])
  const first = new File(["one"], "types.xsd")
  const replacement = new File(["two"], "types.xsd")
  open(2, [first])
  open(2, [replacement])
  const worker = run()
  expect(worker.request.files).toEqual([replacement])
  worker.finish({
    kind: "invalidSchema",
    issues: [{ message: "Missing type" }],
  })
  expect(screen.getByText("Missing type")).toBeTruthy()
  fireEvent.click(button(m.removeDependency.replace("{name}", "types.xsd")))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  expect(run().request.files).toEqual([])
})
