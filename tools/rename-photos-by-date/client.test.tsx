import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
const file = new File(["test"], "Trip.JPG")
const stamp = "2024-02-29_09-30-00"
const click = (name: string) => fireEvent.click(screen.getByText(name))
function setup() {
  const workers: FakeWorker[] = []
  class FakeWorker {
    onmessage!: (event: { data: unknown }) => void
    onerror!: () => void
    terminate = vi.fn()
    postMessage() {
      workers.push(this)
    }
  }
  vi.stubGlobal("Worker", FakeWorker)
  const { container } = render(<Client messages={m} lang="en" />)
  return (files = [file]) => {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files },
    })
    return workers.at(-1)!
  }
}
test("cancels previous batches and recovers from oversized selections and worker errors", () => {
  const select = setup()
  select(Array(301).fill(file))
  screen.getByText(m.limit)
  select([{ size: 500000001 } as File])
  screen.getByText(m.limit)
  const old = select()
  screen.getByText(m.reading)
  const next = select()
  expect(old.terminate).toHaveBeenCalled()
  act(() => old.onmessage({ data: [{ stamp }] }))
  act(() => next.onerror())
  screen.getByText(m.failed)
  const current = select()
  click(m.cancel)
  expect(current.terminate).toHaveBeenCalled()
})
test("exports only eligible files with the previewed names and retries failed ZIPs", async () => {
  const select = setup()
  const worker = select([file, new File([], "other.png")])
  act(() => worker.onmessage({ data: [{ stamp }, { error: "missing" }] }))
  select(Array(301).fill(file))
  screen.getByText(m.limit)
  screen.getByText(stamp + ".JPG")
  screen.getByText(m.missing)
  fireEvent.click(screen.getByRole("checkbox"))
  const format = screen.getByRole("combobox")
  fireEvent.change(format, { target: { value: "compact" } })
  screen.getByText("20240229_093000_Trip.JPG")
  fireEvent.change(format, { target: { value: "standard" } })
  const blob = new Blob()
  vi.mocked(createZip)
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce(blob)
  click(m.download)
  await screen.findByText(m.zipError)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "photos-by-date.zip")
  )
  expect(vi.mocked(createZip).mock.calls[1]![0]).toEqual([
    { path: stamp + "_Trip.JPG", file },
  ])
  click(m.clear)
  expect(screen.queryByRole("table")).toBeNull()
})
test("stops a ZIP and ignores late completion after replacement", async () => {
  const select = setup()
  const worker = select()
  act(() => worker.onmessage({ data: [{ stamp }] }))
  let finish!: (b: Blob) => void
  vi.mocked(createZip).mockImplementation(
    (_items, _level, _signal, progress) => {
      progress({ path: "photo", percent: 20 })
      return new Promise((resolve) => {
        finish = resolve
      })
    }
  )
  click(m.download)
  fireEvent.click(screen.getByText(/20%/))
  await act(async () => finish(new Blob()))
  click(m.download)
  const replacement = select()
  await act(async () => {
    vi.mocked(createZip).mock.calls[1]![3]({ path: "photo", percent: 30 })
    finish(new Blob())
  })
  act(() => replacement.onmessage({ data: [{ error: "unreadable" }] }))
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  expect(downloadBlob).not.toHaveBeenCalled()
})
