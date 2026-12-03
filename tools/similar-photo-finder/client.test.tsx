import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { ScanMessage } from "./scan.worker"

class Scan {
  static active: Scan
  postMessage = vi.fn()
  terminate = vi.fn()
  onmessage?: (message: { data: ScanMessage }) => void

  constructor() {
    Scan.active = this
  }

  emit(data: ScanMessage) {
    act(() => this.onmessage?.({ data }))
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function start() {
  vi.stubGlobal("Worker", Scan)
  const files = ["original.jpg", "web.jpg", "other.png", "another.png"].map(
    (name) => new File(["fixture"], name)
  )
  const view = render(<Client lang="en" messages={m} />)
  const picker =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  fireEvent.change(picker, { target: { files } })
  fireEvent.click(screen.getByRole("button", { name: m.scan }))
  expect(Scan.active.postMessage).toHaveBeenCalledWith(files)
  return Scan.active
}

it("reports progress and opens the next candidate group after confirmation", () => {
  const scan = start()
  scan.emit({ kind: "progress", current: 2 })
  expect(screen.getByText("Reading photos: 2 / 4")).toBeDefined()
  const photos = Array.from({ length: 4 }, (_, index) => ({
    index,
    width: 100,
    height: 100,
    size: 7,
  }))
  scan.emit({
    kind: "done",
    groups: [photos.slice(0, 2), photos.slice(2)],
    skipped: 0,
  })
  expect(screen.getByText("original.jpg")).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: m.confirm }))
  expect(screen.getByText("Group 2 of 2")).toBeDefined()
  expect(screen.getByText("Groups reviewed: 1 / 2")).toBeDefined()
  expect(screen.getByText("other.png")).toBeDefined()
})

it("cancels an active scan and keeps the source selection available for retry", () => {
  const scan = start()
  fireEvent.click(screen.getByRole("button", { name: m.cancel }))
  expect(scan.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText("Photos selected: 4")).toBeDefined()
  expect(
    (screen.getByRole("button", { name: m.scan }) as HTMLButtonElement).disabled
  ).toBe(false)
})
