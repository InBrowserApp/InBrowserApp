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

const file = new File(["order\n1\n2"], "orders.csv", { type: "text/csv" })
const output = {
  kind: "ready",
  zip: new Blob(["ZIP"]),
  filename: "orders-split.zip",
  rows: 2500,
  count: 3,
} as const

afterEach(() => {
  cleanup()
  instances.length = 0
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("uses the editable row count, shows the resulting archive and clears stale downloads", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:zip")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const { pick, split } = setup()
  pick(file)
  const rows = screen.getByLabelText<HTMLInputElement>(m.rows)
  expect(rows.value).toBe("1000")
  split()
  const worker = instances[0]!
  expect(worker.postMessage).toHaveBeenCalledWith({ file, limit: 1000 })
  expect(screen.getByRole("button", { name: m.splitting })).toBeTruthy()
  act(() => worker.onmessage?.({ data: output }))
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText("2,500")).toBeTruthy()
  const link = await screen.findByRole("link", { name: m.download })
  expect(link.getAttribute("download")).toBe("orders-split.zip")
  fireEvent.change(rows, { target: { value: "500" } })
  expect(screen.queryByRole("link", { name: m.download })).toBeNull()
  split()
  expect(instances[1]!.postMessage).toHaveBeenCalledWith({ file, limit: 500 })
})

test("a replacement or cancellation stops work and ignores late worker replies", () => {
  const { pick, split } = setup()
  pick(file)
  split()
  const original = instances[0]!
  const replacement = new File(["order\n3"], "new.csv")
  pick(replacement)
  act(() => original.onmessage?.({ data: output }))
  expect(original.terminate).toHaveBeenCalledOnce()
  expect(screen.queryByText(m.ready)).toBeNull()
  expect(screen.getByText("new.csv")).toBeTruthy()
  split()
  fireEvent.click(screen.getByRole("button", { name: m.cancel }))
  expect(instances[1]!.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText("new.csv")).toBeTruthy()
})

test("reports an invalid limit with the input and recovers with a new limit", () => {
  const { pick, split } = setup()
  pick(file)
  const rows = screen.getByLabelText(m.rows)
  fireEvent.change(rows, { target: { value: "0" } })
  split()
  act(() => instances[0]!.onmessage?.({ data: { kind: "invalidLimit" } }))
  expect(screen.getByRole("alert").textContent).toBe(m.invalidLimit)
  expect(rows.getAttribute("aria-invalid")).toBe("true")
  fireEvent.change(rows, { target: { value: "2" } })
  expect(screen.queryByRole("alert")).toBeNull()
  split()
  act(() => instances[1]!.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
