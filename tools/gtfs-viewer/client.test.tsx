import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { parseFeed, type FeedResult } from "./core/feed"
import messages from "./messages/en.json"
import { sample } from "./sample"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({
    onSelect,
    selected,
    dashedLines,
  }: {
    onSelect: (index: number) => void
    selected?: number
    dashedLines: boolean
  }) => (
    <div>
      <button onClick={() => onSelect(0)}>First marker</button>
      <button onClick={() => onSelect(4)}>Route line</button>
      <output>{selected ?? "No selected stop"}</output>
      <span>{dashedLines ? "Dashed path" : "Solid path"}</span>
    </div>
  ),
}))

class MockReader {
  static active: MockReader
  onmessage?: (event: MessageEvent<FeedResult>) => void
  onerror?: () => void
  terminate = vi.fn()
  postMessage = vi.fn()

  constructor() {
    MockReader.active = this
  }

  respond(result: FeedResult) {
    act(() => this.onmessage?.(new MessageEvent("message", { data: result })))
  }
}

function start() {
  vi.stubGlobal("Worker", MockReader)
  const { container } = render(<Client messages={messages} lang="en" />)
  return container.querySelector<HTMLInputElement>('input[type="file"]')!
}

function selectFile(input: HTMLInputElement, name: string) {
  fireEvent.change(input, { target: { files: [new File([], name)] } })
  return MockReader.active
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("opens the sample, changes routes and retains a visible trip across dates", () => {
  start()
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  const reader = MockReader.active
  expect(reader.postMessage).toHaveBeenCalledWith(null)
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  reader.respond(parseFeed(sample))

  const picker = screen.getByRole<HTMLSelectElement>("combobox")
  expect(picker.value).toBe("R1-0800")
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true")
  fireEvent.change(picker, { target: { value: "R1-0830" } })
  const date = screen.getByLabelText<HTMLInputElement>(messages.serviceDate)
  fireEvent.change(date, { target: { value: "2026-12-05" } })
  expect(picker.value).toBe("R1-0830")
  fireEvent.click(screen.getByRole("radio", { name: /Pike Place/ }))
  expect(screen.getByText(messages.noTrips)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.allDates }))
  expect(picker.value).toBe("R2-0815")
  expect(screen.getByText(messages.stopLine)).toBeTruthy()
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "night" },
  })
  expect(screen.getAllByRole("radio")).toHaveLength(1)
  fireEvent.click(screen.getByRole("radio", { name: /Night Loop/ }))
  expect(screen.getByText("25:10:00")).toBeTruthy()
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "unknown" },
  })
  expect(screen.getByText(messages.noRoutes)).toBeTruthy()
})

test("selects a stop from the map or timetable without treating a line as a stop", () => {
  start()
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  MockReader.active.respond(parseFeed(sample))
  const firstStop = screen.getByRole("button", { name: /Pier 50/ })
  fireEvent.click(screen.getByRole("button", { name: "First marker" }))
  expect(firstStop.getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: "Route line" }))
  expect(firstStop.getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(firstStop)
  expect(firstStop.getAttribute("aria-pressed")).toBe("false")
})

test("keeps the last good file on error and resets selection on a same-name replacement", () => {
  const input = start()
  const loaded = selectFile(input, "agency.zip")
  loaded.respond(parseFeed(sample))
  expect(screen.getByText("agency.zip")).toBeTruthy()
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false")
  fireEvent.click(screen.getByRole("radio", { name: /Night Loop/ }))
  const broken = selectFile(input, "bad.zip")
  act(() => broken.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.invalidZip)
  expect(screen.getByText("25:10:00")).toBeTruthy()

  const reading = selectFile(input, "agency.zip")
  const replacement = selectFile(input, "agency.zip")
  expect(reading.terminate).toHaveBeenCalled()
  reading.respond({ error: "emptyFeed" })
  expect(screen.queryByRole("alert")).toBeNull()
  replacement.respond(parseFeed(sample))
  expect(screen.getByRole<HTMLSelectElement>("combobox").value).toBe("R1-0800")
  selectFile(input, "incomplete.zip").respond({
    error: "missingFiles",
    files: ["trips.txt"],
  })
  expect(screen.getByRole("alert").textContent).toContain("trips.txt")
})
