import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./worker"

const instances: MockWorker[] = []
class MockWorker {
  onmessage?: (event: { data: Reply }) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    instances.push(this)
  }
}

function setup() {
  vi.stubGlobal("Worker", MockWorker)
  const view = render(<Client lang="en" messages={m} />)
  const picker =
    view.container.querySelector<HTMLInputElement>('input[type="file"]')!
  return {
    pick(file: File) {
      fireEvent.change(picker, { target: { files: [file] } })
    },
    split() {
      fireEvent.click(screen.getByRole("button", { name: m.split }))
    },
  }
}

const file = new File(["[1,2]"], "orders.json", { type: "application/json" })
const output = {
  kind: "ready",
  zip: new Blob(["ZIP"]),
  filename: "orders-split.zip",
  rows: 2500,
  count: 3,
  largest: 5000000,
} as const

afterEach(() => {
  cleanup()
  instances.length = 0
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("uses the editable record count, shows the resulting archive and clears stale downloads", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:zip")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const { pick, split } = setup()
  pick(file)
  const rows = screen.getByLabelText<HTMLInputElement>(m.rows)
  expect(rows.value).toBe("1000")
  split()
  const worker = instances[0]!
  expect(worker.postMessage).toHaveBeenCalledWith({
    file,
    mode: "rows",
    limit: 1000,
  })
  expect(screen.getByRole("button", { name: m.splitting })).toBeTruthy()
  act(() => worker.onmessage?.({ data: output }))
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText("2,500")).toBeTruthy()
  const link = await screen.findByRole("link", { name: m.download })
  expect(link.getAttribute("download")).toBe("orders-split.zip")
  fireEvent.change(rows, { target: { value: "500" } })
  expect(screen.queryByRole("link", { name: m.download })).toBeNull()
  split()
  expect(instances[1]!.postMessage).toHaveBeenCalledWith({
    file,
    mode: "rows",
    limit: 500,
  })
})

test("a replacement or cancellation stops work and ignores late worker replies", () => {
  const { pick, split } = setup()
  pick(file)
  split()
  const original = instances[0]!
  const replacement = new File(["[3]"], "new.json")
  pick(replacement)
  act(() => original.onmessage?.({ data: output }))
  expect(original.terminate).toHaveBeenCalledOnce()
  expect(screen.queryByText(m.ready)).toBeNull()
  expect(screen.getByText("new.json")).toBeTruthy()
  split()
  fireEvent.click(screen.getByRole("button", { name: m.cancel }))
  expect(instances[1]!.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText("new.json")).toBeTruthy()
})

test("reports an invalid limit with the input and recovers with a new limit", () => {
  const { pick, split } = setup()
  pick(file)
  const rows = screen.getByLabelText(m.rows)
  fireEvent.change(rows, { target: { value: "0x10" } })
  split()
  expect(instances).toHaveLength(0)
  expect(screen.getByRole("alert").textContent).toBe(m.invalidLimit)
  expect(rows.getAttribute("aria-invalid")).toBe("true")
  fireEvent.change(rows, { target: { value: "२๐" } })
  expect(rows).toHaveProperty("value", "20")
  expect(screen.queryByRole("alert")).toBeNull()
  split()
  act(() => instances[0]!.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})

test("adjusts a size limit, shows actual bytes and keeps the original record limit", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:zip")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const { pick, split } = setup()
  pick(file)
  fireEvent.click(screen.getByText(m.bySize))
  const field = screen.getByLabelText<HTMLInputElement>(m.maxSize)
  expect(field.value).toBe("5")
  screen.getByText("5,000,000 bytes")
  fireEvent.change(field, { target: { value: "-1" } })
  split()
  screen.getByText(m.invalidSize)
  expect(instances).toHaveLength(0)
  fireEvent.change(field, { target: { value: "5" } })
  split()
  expect(instances[0]!.postMessage).toHaveBeenCalledWith({
    file,
    mode: "bytes",
    limit: 5000000,
  })
  act(() =>
    instances[0]!.onmessage?.({
      data: { kind: "tooLarge", row: 12, bytes: 6500000 },
    })
  )
  expect(screen.getByRole("alert").textContent).toContain(
    "12 needs 6,500,000 bytes"
  )
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "KB" } })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.change(field, { target: { value: "7000,5" } })
  split()
  expect(instances[1]!.postMessage).toHaveBeenCalledWith({
    file,
    mode: "bytes",
    limit: 7000500,
  })
  act(() => instances[1]!.onmessage?.({ data: output }))
  screen.getByText("5,000,000 bytes")
  await screen.findByRole("link", { name: m.download })
  fireEvent.click(screen.getByText(m.byRows))
  expect(screen.queryByRole("link")).toBeNull()
  expect(screen.getByLabelText(m.rows)).toHaveProperty("value", "1000")
})
test("reports the line for invalid JSON Lines", () => {
  const { pick, split } = setup()
  pick(new File(["1\nbad"], "batch.jsonl"))
  split()
  act(() =>
    instances[0]!.onmessage?.({ data: { kind: "invalidLine", line: 2 } })
  )
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalidLine.replace("{line}", "2")
  )
})
test("ignores premature submission and keeps the active split mode selected", () => {
  const { pick, split } = setup()
  fireEvent.submit(screen.getByLabelText(m.rows).closest("form")!)
  fireEvent.click(screen.getByText(m.byRows))
  expect(instances).toHaveLength(0)
  pick(file)
  split()
  fireEvent.submit(screen.getByLabelText(m.rows).closest("form")!)
  expect(instances).toHaveLength(1)
})
