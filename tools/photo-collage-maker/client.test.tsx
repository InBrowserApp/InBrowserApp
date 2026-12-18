import { afterEach, test, expect, vi } from "vitest"
import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import {
  loadStillPhotoSource,
  canvasBlob,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
  canvasBlob: vi.fn(),
}))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

function setup() {
  vi.mocked(loadStillPhotoSource).mockResolvedValue({
    width: 400,
    height: 300,
    image: new Image(),
  })
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
    fillRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<Client lang="en" messages={m} />)
  return (...names: string[]) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: names.map((n) => new File(["image"], n)) },
    })
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

test("keeps crops with photos across selection and order changes", async () => {
  const add = setup()
  add("one", "two")
  await screen.findByText("one")
  change(m.zoom, "200")
  change(m.y, "30")
  change(m.x, "60")
  click(m.next)
  expect(
    screen.getByLabelText("Photo 2 of 2 · one").getAttribute("aria-pressed")
  ).toBe("true")
  click("Photo 1 of 2 · two")
  expect(screen.getByLabelText(m.zoom)).toHaveProperty("value", "100")
  const cell = screen.getByLabelText("Photo 2 of 2 · one")
  fireEvent.keyDown(cell, { key: "ArrowRight" })
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "55")
  expect(screen.getByLabelText(m.y)).toHaveProperty("value", "30")
  click(m.previous)
  click(m.reset)
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "50")
  click(m.remove)
  expect(screen.getByText(m.more)).toBeTruthy()
  click(m.clear)
  expect(screen.queryByRole("slider")).toBeNull()
})
test("preserves usable photos on failed input, caps batches and recovers from export failure", async () => {
  const add = setup()
  vi.mocked(loadStillPhotoSource).mockRejectedValueOnce(new Error())
  add("bad", "1", "2", "3", "4", "5", "6", "7")
  expect((await screen.findByRole("alert")).textContent).toBe(m.invalid)
  expect(screen.getByText(m.limit)).toBeTruthy()
  expect(loadStillPhotoSource).toHaveBeenCalledTimes(7)
  change(m.format, "story")
  change(m.layout, "featured")
  change(m.background, "black")
  change(m.gap, "24")
  const png = new Blob()
  vi.mocked(canvasBlob).mockResolvedValueOnce(null).mockResolvedValueOnce(png)
  click(m.download)
  await screen.findByText(m.failed)
  expect(downloadBlob).not.toHaveBeenCalled()
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "collage.png")
  )
  expect(vi.mocked(canvasBlob).mock.calls[1]![0]).toMatchObject({
    width: 1080,
    height: 1920,
  })
})

test("captures the primary drag, clamps the crop and ignores movement after release", async () => {
  const add = setup()
  add("one", "two")
  const button = await screen.findByLabelText("Photo 1 of 2 · one")
  button.setPointerCapture = vi.fn()
  vi.spyOn(
    document.querySelector("canvas")!,
    "getBoundingClientRect"
  ).mockReturnValue(new DOMRect(0, 0, 540, 540))
  const start = {
    isPrimary: true,
    button: 0,
    pointerId: 2,
    clientX: 100,
    clientY: 200,
  }
  fireEvent.pointerDown(button, { ...start, isPrimary: false })
  expect(button.setPointerCapture).not.toHaveBeenCalled()
  fireEvent.pointerDown(button, start)
  expect(button.setPointerCapture).toHaveBeenCalledWith(2)
  fireEvent.pointerMove(button, { ...start, clientX: 700, clientY: 900 })
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "0")
  expect(screen.getByLabelText(m.y)).toHaveProperty("value", "50")
  fireEvent.lostPointerCapture(button)
  fireEvent.pointerMove(button, { ...start, clientX: -900 })
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "0")
  change(m.zoom, "200")
  fireEvent.pointerDown(button, start)
  fireEvent.pointerMove(button, { ...start, clientX: -1600, clientY: -1500 })
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "100")
  expect(screen.getByLabelText(m.y)).toHaveProperty("value", "100")
})
test("a delayed import cannot overwrite a drag made while controls are disabled", async () => {
  const add = setup()
  add("one", "two")
  const button = await screen.findByLabelText("Photo 1 of 2 · one")
  button.setPointerCapture = vi.fn()
  const source = { image: new Image(), width: 70, height: 70 }
  let finish!: (image: typeof source) => void
  vi.mocked(loadStillPhotoSource).mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  add("three")
  await screen.findByText(m.reading)
  fireEvent.pointerDown(button, {
    pointerId: 1,
    isPrimary: true,
    button: 0,
    clientX: 90,
    clientY: 70,
  })
  fireEvent.pointerMove(button, { pointerId: 1, clientX: 10, clientY: 70 })
  expect(button.setPointerCapture).not.toHaveBeenCalled()
  finish(source)
  await screen.findByLabelText("Photo 3 of 3 · three")
  expect(screen.getByLabelText(m.x)).toHaveProperty("value", "50")
})
