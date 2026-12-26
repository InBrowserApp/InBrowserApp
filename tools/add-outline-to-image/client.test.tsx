import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import {
  canvasBlob,
  loadStillPhotoSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Editor from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
const file = new File(["png"], "test.logo.png", { type: "image/png" })
function setup(alpha = 0, upload = true, width = 2, height = 1) {
  const data = new Uint8ClampedArray(width * height * 4)
  data[3] = 255
  data[7] = alpha
  const release = vi.fn()
  vi.mocked(loadStillPhotoSource).mockResolvedValue({
    width,
    height,
    image: document.createElement("canvas"),
    cleanup: release,
  })
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
    putImageData: vi.fn(),
    createImageData: (width: number, height: number) => ({
      width,
      height,
      data: new Uint8ClampedArray(width * height * 4),
    }),
    getImageData: () => ({
      width,
      height,
      data,
    }),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<Editor messages={m} />)
  const open = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  if (upload) open()
  return { open, release }
}
it("uses native output dimensions and restores valid settings after invalid input", async () => {
  const { release } = setup()
  const canvas = await screen.findByLabelText(m.preview)
  expect(canvas.getAttribute("width")).toBe("4")
  fireEvent.change(screen.getByRole("slider"), { target: { value: "20" } })
  expect(canvas.getAttribute("width")).toBe("42")
  fireEvent.change(screen.getByLabelText(m.hex), { target: { value: "z" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.reset))
  fireEvent.change(screen.getByLabelText(m.color), {
    target: { value: "#112233" },
  })
  vi.mocked(canvasBlob).mockResolvedValueOnce(null).mockResolvedValueOnce(file)
  fireEvent.click(screen.getByText(m.download))
  expect(await screen.findByText(m.saveError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "test.logo-outline.png")
  )
  cleanup()
  expect(release).toHaveBeenCalledOnce()
})
it("releases unsuitable sources and provides recovery", async () => {
  const { release, open } = setup(255)
  expect(await screen.findByRole("link")).toBeTruthy()
  expect(release).toHaveBeenCalledOnce()
  vi.mocked(loadStillPhotoSource).mockRejectedValueOnce(new Error())
  open()
  expect(await screen.findByText(m.failed)).toBeTruthy()
})
it("opens the built-in example without uploading a file", async () => {
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 2
      naturalHeight = 1
      decode() {
        return Promise.resolve()
      }
    }
  )
  setup(0, false)
  fireEvent.click(screen.getByText(m.example))
  expect(await screen.findByLabelText(m.preview)).toBeTruthy()
  expect(loadStillPhotoSource).not.toHaveBeenCalled()
})
it("keeps edits after a bad replacement and completes an export during a good one", async () => {
  const { open, release } = setup()
  const preview = await screen.findByLabelText(m.preview)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "17" } })
  vi.mocked(loadStillPhotoSource).mockRejectedValueOnce(new Error())
  open()
  await screen.findByText(m.failed)
  expect(screen.getByLabelText(m.preview)).toBe(preview)
  expect(preview.getAttribute("width")).toBe("36")
  expect(release).not.toHaveBeenCalled()
  let finish!: (blob: Blob) => void
  const pending = new Promise<Blob>((resolve) => {
    finish = resolve
  })
  vi.mocked(canvasBlob).mockReturnValueOnce(pending)
  fireEvent.click(screen.getByText(m.download))
  open()
  await waitFor(() => expect(release).toHaveBeenCalledOnce())
  expect(screen.getByLabelText(m.preview)).not.toBe(preview)
  finish(file)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "test.logo-outline.png")
  )
})

it("flushes the latest large-image changes before exporting", async () => {
  setup(0, true, 1000, 1000)
  const canvas = await screen.findByLabelText(m.preview)
  const slider = screen.getByRole("slider")
  fireEvent.change(slider, { target: { value: "45" } })
  fireEvent.change(slider, { target: { value: "55" } })
  expect(canvas.getAttribute("width")).toBe("1060")
  vi.mocked(canvasBlob).mockResolvedValueOnce(file)
  fireEvent.click(screen.getByText(m.download))
  expect(canvas.getAttribute("width")).toBe("1110")
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledOnce())
})
