import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { loadImageSource } from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import PerspectiveCorrector from "./client"
import messages from "./messages/en.json"
import { exportImage, readPixels } from "./render"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadImageSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./render", () => ({
  drawPixels: vi.fn(),
  readPixels: vi.fn(),
  exportImage: vi.fn(),
}))

const image = { image: new Image(), width: 800, height: 600, cleanup: vi.fn() }
const sample = { width: 2, height: 2, data: new Uint8ClampedArray(16) }
const output = new Blob(["corrected"])
const button = (name: string) => screen.getByRole("button", { name })
const picture = (name = "receipt.jpg") =>
  new File(["image"], name, { type: "image/jpeg" })

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(loadImageSource).mockResolvedValue(image)
  vi.mocked(readPixels).mockReturnValue(sample)
  vi.mocked(exportImage).mockResolvedValue(output)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    {} as CanvasRenderingContext2D
  )
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  const view = render(<PerspectiveCorrector messages={messages} lang="en" />)
  const input =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  return {
    pick: (file = picture()) =>
      fireEvent.change(input, { target: { files: [file] } }),
  }
}

async function select(label: string, option: string) {
  fireEvent.keyDown(screen.getByRole("combobox", { name: label }), {
    key: "ArrowDown",
  })
  fireEvent.click(await screen.findByRole("option", { name: option }))
}

it("opens the photo, edits a corner by keyboard, applies a ratio and exports PNG", async () => {
  const { pick } = setup()
  expect(button(messages.chooseFile)).toBeTruthy()
  pick()
  await screen.findByText("receipt.jpg")
  fireEvent.keyDown(button(messages.topRight), {
    key: "ArrowLeft",
    shiftKey: true,
  })
  expect(button(messages.topRight).getAttribute("aria-pressed")).toBe("true")
  await select(messages.ratio, "A4 · Landscape")
  await select(messages.format, "PNG")
  fireEvent.click(button("Download PNG"))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(output, "receipt-corrected.png")
  )
  const [, quad, size, format] = vi.mocked(exportImage).mock.calls[0]!
  expect(format).toBe("png")
  expect(quad[1].x).toBeCloseTo(0.915)
  expect(size.width / size.height).toBeCloseTo(297 / 210, 2)
  fireEvent.click(button(messages.reset))
  expect(button(messages.topLeft).getAttribute("aria-pressed")).toBe("true")
})

it("preserves the current image after a failed replacement and allows export retry", async () => {
  const { pick } = setup()
  pick()
  await screen.findByText("receipt.jpg")
  vi.mocked(loadImageSource).mockRejectedValueOnce(new Error())
  pick(picture("broken.jpg"))
  await screen.findByText(messages.openError)
  expect(screen.getByText("receipt.jpg")).toBeTruthy()

  vi.mocked(exportImage).mockRejectedValueOnce(new Error())
  fireEvent.click(button("Download JPG"))
  await screen.findByText(messages.exportError)
  fireEvent.click(button("Download JPG"))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(output, "receipt-corrected.jpg")
  )
  expect(screen.queryByText(messages.exportError)).toBeNull()
})
