import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/pdf-reader/editing", () => ({
  openEditablePdf: async (file: File) => {
    if (file.name === "bad") throw Error()
    return { numPages: Number(file.name), getPage: async (n: number) => n }
  },
  renderEditablePage: async (n: number) => {
    if (n === 2) throw Error()
    return { canvas: { toDataURL: () => "data:image/png;base64,AA==" } }
  },
}))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  const { container } = render(<Tool lang="en" messages={m} />)
  const inputs = container.querySelectorAll("input[type=file]")
  return (i: number, name: string, size = 1) => {
    const file = new File(["."], name)
    Object.defineProperty(file, "size", { value: size })
    fireEvent.change(inputs[i]!, { target: { files: [file] } })
  }
}
test("previews source positions, sends settings to the worker and clears both scans", async () => {
  const job = {
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: vi.fn(),
    onerror: vi.fn(),
  }
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        return job
      }
    }
  )
  const select = setup()
  select(0, "3")
  select(1, "2")
  await screen.findByText(m.uneven)
  fireEvent.click(screen.getAllByText(m.reverse)[1]!)
  fireEvent.click(screen.getByText(m.rotate))
  await screen.findByText(m.noPreview)
  expect(screen.getByText("Source page 2 → output page 2")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.next))
  fireEvent.click(screen.getByText(m.rotate))
  expect(screen.getByText("Source page 1 → output page 4")).toBeTruthy()
  fireEvent.click(screen.getByText(m.rotate))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } })
  expect(screen.getByText(m.missing)).toBeTruthy()
  expect(screen.getByRole("figure", { name: m.back }).textContent).toContain(
    m.missing
  )
  fireEvent.click(screen.getByLabelText(m.previous))
  fireEvent.click(screen.getByText(m.download))
  expect(job.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      back: expect.objectContaining({ reverse: true }),
      rotate: true,
    })
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(job.terminate).toHaveBeenCalled()
  expect(screen.queryByText(m.preview)).toBeNull()
})
test("handles failure and retries", async () => {
  const responses = [false, true]
  vi.stubGlobal(
    "Worker",
    class {
      onmessage?: (e: { data: Blob }) => void
      onerror?: () => void
      terminate = vi.fn()
      postMessage() {
        if (responses.shift()) this.onmessage?.({ data: new Blob() })
        else this.onerror?.()
      }
    }
  )
  const select = setup()
  select(0, "1")
  select(1, "1")
  fireEvent.click(await screen.findByText(m.download))
  await screen.findByText(m.failed)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "interleaved.pdf"
    )
  )
})
test("rejects invalid, oversized and overlong inputs", async () => {
  const select = setup()
  select(0, "bad")
  await screen.findByText(m.invalid)
  select(0, "251")
  await screen.findByText(m.large)
  select(1, "1", 40 * 1024 * 1024 + 1)
  expect(screen.getAllByText(m.large)).toHaveLength(2)
})
