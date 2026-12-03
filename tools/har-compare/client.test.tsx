import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import HarCompare from "./client"
import messages from "./messages/en.json"
import type { ReadResult } from "./workers/read.worker"

const workers: TestWorker[] = []
class TestWorker {
  onmessage?: (event: MessageEvent<ReadResult>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    workers.push(this)
  }
  finish(data: ReadResult) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

function pick(group: string, name: string) {
  const input = screen
    .getByRole("group", { name: group })
    .querySelector("input")!
  const file = new File(["data"], name)
  fireEvent.change(input, { target: { files: [file] } })
  const worker = workers.at(-1)!
  expect(worker.postMessage).toHaveBeenCalledWith(file)
  return worker
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  workers.length = 0
})

describe("HAR Compare", () => {
  it("opens the example and lets users find, sort and filter changes", () => {
    render(<HarCompare messages={messages} lang="en" />)
    fireEvent.click(screen.getByRole("button", { name: "Load example" }))
    expect(screen.getByText("+220 ms")).toBeTruthy()
    expect(screen.getAllByRole("listitem")).toHaveLength(6)
    fireEvent.change(screen.getByRole("combobox", { name: "Sort requests" }), {
      target: { value: "transfer" },
    })
    expect(screen.getAllByRole("listitem")[0]?.textContent).toContain(
      "/api/products"
    )
    fireEvent.click(screen.getByRole("button", { name: "Added 1" }))
    expect(screen.getByRole("listitem").textContent).toContain(
      "summer-sale.webp"
    )
    fireEvent.click(screen.getByRole("button", { name: "Removed 1" }))
    expect(screen.getByRole("listitem").textContent).toContain(
      "spring-sale.webp"
    )
    fireEvent.click(screen.getByRole("button", { name: "All 7" }))
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: " GET https://shop.example/assets/logo.svg " },
    })
    expect(
      within(screen.getByRole("listitem")).getByText("Unchanged")
    ).toBeTruthy()
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "no match" },
    })
    expect(screen.getByRole("status").textContent).toBe(messages.noMatches)
  })

  it("keeps the current file after invalid input and ignores superseded reads", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<HarCompare messages={messages} lang="en" />)
    const old = pick("Before", "old.har")
    expect(screen.queryByRole("button", { name: "Load example" })).toBeNull()
    const next = pick("Before", "before.har")
    expect(old.terminate).toHaveBeenCalled()
    old.finish({ requests: [] })
    expect(screen.queryByText("old.har")).toBeNull()
    next.finish({ requests: [] })
    pick("After", "after.har").finish({ requests: [] })
    expect(screen.getByText(messages.same)).toBeTruthy()
    pick("After", "invalid.har").finish({ error: "invalidHar" })
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidHar)
    expect(screen.getByText("after.har")).toBeTruthy()
    const failed = pick("After", "failed.har")
    act(() => failed.onerror?.())
    expect(screen.getByRole("alert").textContent).toBe(messages.readFailed)
    expect(screen.getByText(messages.same)).toBeTruthy()
  })

  it("shows sub-microsecond differences accurately", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<HarCompare messages={messages} lang="en" />)
    const request = {
      method: "GET",
      url: "https://example.com/",
      duration: 15,
      status: 200,
      transfer: 120,
    }
    pick("Before", "before.har").finish({ requests: [request] })
    pick("After", "after.har").finish({
      requests: [{ ...request, duration: 15.0001 }],
    })
    expect(screen.getByText("+0.0001 ms")).toBeTruthy()
  })

  it("reveals more requests without mounting every row at once", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<HarCompare messages={messages} lang="en" />)
    pick("Before", "before.har").finish({ requests: [] })
    const requests = Array.from({ length: 51 }, (_, index) => ({
      method: "GET",
      url: `https://example.com/${index}`,
      status: 200,
      transfer: 120,
      duration: 10,
    }))
    pick("After", "after.har").finish({ requests })
    expect(screen.getAllByRole("listitem")).toHaveLength(50)
    fireEvent.click(screen.getByRole("button", { name: "Show more" }))
    expect(screen.getAllByRole("listitem")).toHaveLength(51)
  })
})
