import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
const workers: FakeWorker[] = []
class FakeWorker {
  onmessage!: (event: { data: unknown }) => void
  onerror!: () => void
  terminate = vi.fn()
  postMessage() {
    workers.push(this)
  }
}
function upload(name: string) {
  fireEvent.change(document.querySelector("input[type=file]")!, {
    target: { files: [new File(["doc"], name)] },
  })
  return workers.at(-1)!
}
beforeEach(() => {
  vi.stubGlobal("Worker", FakeWorker)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:csv")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  workers.length = 0
})
test("coordinates are opt-in and reset on replacement", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText(m.loading)
  const data = {
    count: 1,
    preview: [{ row: 1, latitude: 0 }],
    basic: { columns: ["row"], file: new Blob() },
    gps: { columns: ["row", "latitude"], file: new Blob() },
  }
  act(() => workers[0]!.onmessage({ data }))
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByText(m.latitude)
  expect(screen.getByRole("link").getAttribute("download")).toBe("ride.csv")
  const next = upload("test.run.FIT")
  act(() =>
    next.onmessage({
      data: { ...data, basic: { columns: ["row", "power"], file: new Blob() } },
    })
  )
  expect(screen.queryByText(m.latitude)).toBeNull()
  expect(screen.getByRole("link").getAttribute("download")).toBe("test.run.csv")
  const pending = upload("late.fit")
  fireEvent.click(screen.getByText(m.clear))
  expect(pending.terminate).toHaveBeenCalled()
  act(() => pending.onmessage({ data }))
  expect(screen.queryByRole("region")).toBeNull()
})
test("handles indoor sessions and read failures", () => {
  render(<Client lang="en" messages={m} />)
  const file = upload("ride.fit")
  act(() =>
    file.onmessage({
      data: {
        count: 1,
        preview: [{ power: 0 }],
        basic: { columns: ["power"], file: new Blob() },
      },
    })
  )
  screen.getByText(m.noGps)
  screen.getByText("0")
  const next = upload("broken.fit")
  act(() => next.onerror())
  screen.getByText(m.invalid)
})
