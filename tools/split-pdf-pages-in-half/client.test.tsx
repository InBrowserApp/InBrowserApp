import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { expect, afterEach, test, vi } from "vitest"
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
    return { canvas: document.createElement("canvas") }
  },
}))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  const { container } = render(<Tool messages={m} lang="en" />)
  return (name: string, size = 1) => {
    const file = new File(["."], name)
    Object.defineProperty(file, "size", { value: size })
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  }
}
const button = (name: string) => screen.getByRole("button", { name })
test("previews the output order, keeps selected pages and exports updated settings", async () => {
  const send = vi.fn()
  vi.stubGlobal(
    "Worker",
    class {
      terminate = vi.fn()
      onmessage?: (event: { data: Blob }) => void
      postMessage(data: unknown) {
        send(data)
        this.onmessage?.({ data: new Blob() })
      }
    }
  )
  setup()("3")
  await screen.findByText("Output pages: 6")
  fireEvent.click(screen.getByLabelText(m.keep))
  expect(screen.getByText("Output pages: 5")).toBeTruthy()
  fireEvent.click(button(m.next))
  await screen.findByText(m.noPreview)
  fireEvent.click(button(m.previous))
  fireEvent.change(screen.getByLabelText(m.preview), { target: { value: "2" } })
  await screen.findByText("4")
  fireEvent.change(screen.getByLabelText(m.order), {
    target: { value: "bottom" },
  })
  fireEvent.change(screen.getByLabelText(m.fromTop), {
    target: { value: "42" },
  })
  fireEvent.click(button(m.center))
  fireEvent.click(screen.getByLabelText(m.keep))
  fireEvent.click(screen.getByLabelText(m.keep))
  fireEvent.click(button(m.download))
  expect(send).toHaveBeenCalledWith(
    expect.objectContaining({ order: "bottom", percent: 50, whole: [0] })
  )
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "split-pages.pdf")
  fireEvent.click(button(m.clear))
  expect(screen.queryByText(m.preview)).toBeNull()
})
test("recovers from invalid inputs, page and size limits, and export failure", async () => {
  vi.stubGlobal("Worker", undefined)
  const pick = setup()
  pick("bad")
  await screen.findByText(m.invalid)
  pick("501")
  await screen.findByText(m.large)
  pick("1", 51 * 1024 * 1024)
  await screen.findByText(m.large)
  pick("1")
  await screen.findByText(m.download)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.failed)
  )
  fireEvent.click(screen.getByLabelText(m.keep))
  expect(button(m.download).hasAttribute("disabled")).toBe(true)
})
