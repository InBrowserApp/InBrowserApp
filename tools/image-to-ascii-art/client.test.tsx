import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import {
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Converter from "./client"
import { characters } from "./core/art"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["img"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 2000,
  height: 2000,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
let shade: number
beforeEach(() => {
  shade = 128
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({
      data: new Uint8ClampedArray(w * h * 4).fill(shade),
    }),
  } as unknown as CanvasRenderingContext2D)
  load.mockResolvedValue(source)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
test("maps brightness and opacity to fixed-width rows", () => {
  const pixels = Uint8ClampedArray.of(
    0,
    0,
    0,
    255,
    255,
    255,
    255,
    255,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    128
  )
  expect(characters(pixels, 2, false)).toBe("@ \n +")
  expect(characters(pixels, 2, true)).toBe(" @\n  ")
  expect(
    characters(
      Uint8ClampedArray.of(255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255),
      3,
      false
    )
  ).toBe("#-%")
})
function setup() {
  const { container } = render(<Converter messages={m} lang="en" />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
test("loads the example, adjusts the width and exports exactly the preview", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  shade = 255
  setup()
  fireEvent.click(screen.getByText(m.example))
  expect((await screen.findByRole("alert")).textContent).toBe(m.blank)
  expect(screen.queryByText(m.download)).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(source.cleanup).toHaveBeenCalled()
  fireEvent.click(screen.getByLabelText(m.dark))
  const art = screen.getByRole("img", { name: m.preview })
  expect(art.textContent).toBe(Array(40).fill("@".repeat(80)).join("\n"))
  fireEvent.change(screen.getByRole("slider"), { target: { value: "20" } })
  expect(art.textContent).toBe(Array(10).fill("@".repeat(20)).join("\n"))
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "ascii-art.txt")
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toBe(
    art.textContent
  )
})
test("clears unreadable files and recovers from excess rows", async () => {
  const pick = setup()
  load.mockRejectedValueOnce(new Error())
  pick()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  load.mockResolvedValueOnce({ ...source, width: 10, height: 100 })
  pick()
  expect((await screen.findByRole("alert")).textContent).toBe(m.tall)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "20" } })
  expect(screen.getByRole("img", { name: m.preview })).toBeTruthy()
})
test("ignores stale success and failure after replacement", async () => {
  const pick = setup()
  let resolve!: (value: LoadedImageSource) => void
  let reject!: (value: Error) => void
  load
    .mockReturnValueOnce(
      new Promise((done) => {
        resolve = done
      })
    )
    .mockReturnValueOnce(
      new Promise((_, fail) => {
        reject = fail
      })
    )
  pick()
  pick()
  pick()
  await screen.findByText(file.name)
  await act(async () => {
    resolve({ ...source, width: 10, height: 100 })
    reject(new Error())
  })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(
    screen.getByRole("img", { name: m.preview }).textContent?.split("\n")
  ).toHaveLength(40)
})
