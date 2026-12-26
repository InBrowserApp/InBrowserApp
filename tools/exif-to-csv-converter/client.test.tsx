import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

test("leaves coordinates out unless requested and keeps negative values numeric", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const download = screen.getByText(m.download)
  fireEvent.click(download)
  const blob = vi.mocked(downloadBlob).mock.calls[0]![0]
  expect(
    Array.from(new Uint8Array(await blob.slice(0, 3).arrayBuffer()))
  ).toEqual([239, 187, 191])
  expect(await blob.text()).not.toContain("-33.8568")
  expect(screen.queryByText(m.longitude)).toBeNull()
  fireEvent.click(screen.getByRole("checkbox", { name: m.gps }))
  screen.getByText(m.latitude)
  fireEvent.click(download)
  expect(await vi.mocked(downloadBlob).mock.calls[1]![0].text()).toContain(
    ",-33.8568,151.2153,"
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("table")).toBeNull()
})

test("resets GPS on replacement, limits only the preview, and protects untrusted spreadsheet fields", async () => {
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
  const { container } = render(<Client lang="en" messages={m} />)
  const upload = () => {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "test.jpg")] },
    })
    return workers.at(-1)!
  }
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByRole("checkbox"))
  const old = upload()
  screen.getByText(m.reading)
  const next = upload()
  expect(old.terminate).toHaveBeenCalled()
  act(() => old.onmessage({ data: [] }))
  expect(screen.queryByRole("table")).toBeNull()
  const photo = {
    filename: '=1,"夜".jpg',
    make: "  +formula",
    lens: "name;\u200b＝1\t@foo",
    size: 45,
    status: "found",
    longitude: 15,
    latitude: 0,
  }
  act(() => next.onmessage({ data: Array(51).fill(photo) }))
  screen.getByText(m.limit)
  expect(screen.getAllByText(photo.filename)).toHaveLength(50)
  expect(screen.queryByText(m.longitude)).toBeNull()
  fireEvent.click(screen.getByText(m.download))
  const csv = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  const rows = readCsvRows(csv, [","])
  expect(rows).toHaveLength(52)
  expect(rows[1]!.slice(0, 6)).toEqual([
    "'" + photo.filename,
    m.found,
    "",
    "'  +formula",
    "",
    "name;'\u200b＝1\t'@foo",
  ])
  act(() => upload().onerror())
  screen.getByText(m.failed)
  const pending = upload()
  fireEvent.click(screen.getByText(m.cancel))
  expect(pending.terminate).toHaveBeenCalled()
  screen.getByText(m.example)
})
