import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import Converter from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("centers a wide image, adjusts its hotspot and downloads a CUR", async () => {
  const drawImage = vi.fn()
  const cleanupSource = vi.fn()
  const image = new Image()
  vi.mocked(loadStillPhotoSource).mockResolvedValue({
    image,
    width: 128,
    height: 64,
    cleanup: cleanupSource,
  })
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
    getImageData: () => ({ data: new Uint8ClampedArray(64 * 64 * 4) }),
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/png;base64,AA=="
  )
  const { container } = render(<Converter messages={m} />)
  const upload = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "tip.PNG")] },
    })
  upload()
  const [x, y] = (await screen.findAllByRole("slider")) as HTMLInputElement[]
  expect(cleanupSource).toHaveBeenCalledOnce()
  expect(drawImage).toHaveBeenCalledWith(image, 0, 8, 32, 16)
  const preview = screen.getByAltText(m.hotspot).parentElement!
  vi.spyOn(preview, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 20, 320, 320)
  )
  fireEvent.pointerUp(preview, {
    button: 2,
    isPrimary: true,
    clientX: 55,
    clientY: 45,
  })
  expect([x!.value, y!.value]).toEqual(["16", "16"])
  fireEvent.pointerUp(preview, {
    button: 0,
    isPrimary: true,
    clientX: 55,
    clientY: 45,
  })
  expect([x!.value, y!.value]).toEqual(["4", "2"])
  fireEvent.click(screen.getByText("64"))
  expect([x!.value, y!.value]).toEqual(["9", "5"])
  fireEvent.change(x!, { target: { value: "19" } })
  expect(x!.value).toBe("19")
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "tip.cur")
  fireEvent.click(screen.getByText(m.center))
  expect(x!.value).toBe("32")
  vi.mocked(loadStillPhotoSource).mockRejectedValueOnce(new Error())
  upload()
  expect(await screen.findByRole("alert")).toBeTruthy()
  expect(screen.getByText("tip.PNG")).toBeTruthy()
})
