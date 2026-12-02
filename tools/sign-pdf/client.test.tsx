import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import SignPdf from "./client"
import messages from "./messages/en.json"

const mocks = vi.hoisted(() => ({
  open: vi.fn(),
  page: vi.fn(),
  typed: vi.fn(),
  upload: vi.fn(),
  draw: vi.fn(),
  sign: vi.fn(),
  download: vi.fn(),
}))
vi.mock("./pdf-preview", () => ({
  openDocument: mocks.open,
  renderPage: mocks.page,
}))
vi.mock("./signature-image", () => ({
  signatureImage: mocks.draw,
  typedSignature: mocks.typed,
  uploadedSignature: mocks.upload,
}))
vi.mock("./core/sign-pdf", () => ({ signPdf: mocks.sign }))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: mocks.download,
}))

const image = { url: "data:image/png;base64,signature", aspect: 4 }

beforeEach(() => {
  mocks.open.mockResolvedValue({ numPages: 2 })
  mocks.page.mockImplementation(async () => ({
    canvas: document.createElement("canvas"),
    view: { width: 600, height: 800 },
  }))
  mocks.typed.mockReturnValue(image)
  mocks.draw.mockReturnValue(image)
  mocks.upload.mockResolvedValue(image)
  mocks.sign.mockResolvedValue(new Uint8Array([1, 2, 3]))
})

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.restoreAllMocks()
})

function pick(container: HTMLElement, filename = "approval.PDF") {
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["PDF"], filename)] },
  })
}

function button(name: string) {
  return screen.getByRole<HTMLButtonElement>("button", { name })
}

function tab(name: string) {
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
}

function typed() {
  tab(messages.type)
  fireEvent.change(screen.getByRole("textbox", { name: messages.name }), {
    target: { value: "Ada Lovelace" },
  })
  fireEvent.click(button(messages.add))
}

test("signs multiple pages, adjusts the first mark with keyboard controls and saves a copy", async () => {
  const { container } = render(<SignPdf messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  expect(button(messages.download).disabled).toBe(true)
  typed()
  const mark = button("Signature 1")
  const initial = Number.parseFloat(mark.style.left)
  fireEvent.keyDown(mark, { key: "ArrowRight", shiftKey: true })
  fireEvent.keyDown(mark, { key: "Tab" })
  expect(Number.parseFloat(mark.style.left)).toBeCloseTo(initial + 2.5)
  const size = screen.getByRole("slider", { name: messages.size })
  fireEvent.change(size, { target: { value: "45" } })
  expect(mark.style.width).toBe("45%")

  fireEvent.click(button(messages.next))
  await screen.findByRole("img", { name: "Page 2" })
  expect(screen.queryByRole("button", { name: "Signature 1" })).toBeNull()
  fireEvent.click(button(messages.add))
  expect(button("Signature 2")).toBeTruthy()

  fireEvent.click(button(messages.download))
  await screen.findByText(messages.saved)
  expect(mocks.sign).toHaveBeenCalledWith(expect.any(ArrayBuffer), [
    expect.objectContaining({
      page: 1,
      box: expect.objectContaining({ width: 0.45 }),
    }),
    expect.objectContaining({ page: 2 }),
  ])
  expect(mocks.download).toHaveBeenCalledWith(
    expect.any(Blob),
    "approval-signed.pdf"
  )
  fireEvent.click(button(messages.previous))
  await screen.findByRole("img", { name: "Page 1" })
  fireEvent.click(button("Signature 1"))
  fireEvent.click(button(messages.remove))
  expect(screen.queryByRole("button", { name: "Signature 1" })).toBeNull()
  expect(button(messages.download).disabled).toBe(false)
})

test("keeps existing work after invalid replacement and retries export", async () => {
  const { container, unmount } = render(<SignPdf messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  typed()
  mocks.open.mockRejectedValueOnce(new Error("broken document"))
  pick(container, "broken.pdf")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.openError
  )
  expect(button("Signature 1")).toBeTruthy()
  mocks.sign.mockRejectedValueOnce(new Error("export failed"))
  fireEvent.click(button(messages.download))
  await screen.findByText(messages.saveError)
  fireEvent.click(button(messages.download))
  await screen.findByText(messages.saved)
  const first = mocks.open.mock.calls[0]![1] as AbortSignal
  expect(first.aborted).toBe(false)
  unmount()
  expect(first.aborted).toBe(true)
})

test("navigates directly to a page and recovers from a page preview error", async () => {
  const { container } = render(<SignPdf messages={messages} />)
  mocks.page.mockRejectedValueOnce(new Error("could not display page"))
  pick(container)
  await screen.findByText(messages.previewError)
  const page = screen.getByRole("spinbutton", { name: messages.page })
  fireEvent.change(page, { target: { value: "500" } })
  fireEvent.blur(page)
  await screen.findByRole("img", { name: "Page 2" })
  fireEvent.change(page, { target: { value: "" } })
  fireEvent.keyDown(page, { key: "Enter" })
  fireEvent.blur(page)
  expect(button(messages.next).disabled).toBe(true)
})

test("imports a signature image and keeps it if a replacement image fails", async () => {
  const { container } = render(<SignPdf messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  tab(messages.image)
  const input = container.querySelector('input[accept="image/png,image/jpeg"]')!
  fireEvent.change(input, {
    target: { files: [new File(["png"], "signature.png")] },
  })
  await screen.findByRole("img", { name: messages.signature })
  mocks.upload.mockRejectedValueOnce(new Error("bad image"))
  fireEvent.change(input, { target: { files: [new File(["bad"], "bad.png")] } })
  await screen.findByText(messages.imageError)
  fireEvent.click(button(messages.add))
  expect(button("Signature 1")).toBeTruthy()
})

test("draws, clears and moves a signature with a pointer", async () => {
  const context = {
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    clearRect: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  const { container } = render(<SignPdf messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  const pad = screen.getByRole("img", { name: messages.drawHint })
  vi.spyOn(pad, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 320, 120)
  )
  Object.defineProperty(pad, "setPointerCapture", { value: vi.fn() })
  fireEvent.pointerDown(pad, {
    pointerId: 2,
    button: 2,
    clientX: 20,
    clientY: 20,
  })
  expect(button(messages.add).disabled).toBe(true)
  fireEvent.pointerDown(pad, {
    pointerId: 2,
    button: 0,
    clientX: 20,
    clientY: 20,
  })
  fireEvent.pointerMove(pad, { pointerId: 3, clientX: 21, clientY: 22 })
  fireEvent.pointerMove(pad, { pointerId: 2, clientX: 24, clientY: 28 })
  expect(context.stroke).toHaveBeenCalledOnce()
  fireEvent.lostPointerCapture(pad, { pointerId: 2 })
  fireEvent.click(button(messages.add))
  const mark = button("Signature 1")
  fireEvent.click(button(messages.clear))
  expect(context.clearRect).toHaveBeenCalledOnce()
  expect(button(messages.add).disabled).toBe(true)

  vi.spyOn(mark.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 500, 500)
  )
  Object.defineProperty(mark, "setPointerCapture", { value: vi.fn() })
  fireEvent.pointerDown(mark, { pointerId: 4, button: 2 })
  fireEvent.pointerDown(mark, {
    pointerId: 4,
    button: 0,
    clientX: 100,
    clientY: 400,
  })
  fireEvent.pointerMove(mark, { pointerId: 2, clientX: 200, clientY: 300 })
  fireEvent.pointerMove(mark, { pointerId: 4, clientX: 200, clientY: 300 })
  fireEvent.lostPointerCapture(mark, { pointerId: 4 })
  expect(Number.parseFloat(mark.style.left)).toBeCloseTo(35)
  expect(Number.parseFloat(mark.style.top)).toBeCloseTo(56)
})

test("ignores an older file finishing after its replacement", async () => {
  let finishFirst!: (pdf: { numPages: number }) => void
  const first = new Promise<{ numPages: number }>((resolve) => {
    finishFirst = resolve
  })
  const { container } = render(<SignPdf messages={messages} />)
  mocks.open.mockReturnValueOnce(first)
  pick(container, "first.pdf")
  await screen.findByText(messages.opening)
  pick(container, "latest.pdf")
  await screen.findByText("latest.pdf")
  finishFirst({ numPages: 1 })
  await waitFor(() => expect(mocks.open.mock.calls[0]![1].aborted).toBe(true))
  expect(screen.queryByText("first.pdf")).toBeNull()
})
