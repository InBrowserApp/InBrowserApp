import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { test, afterEach, expect, vi } from "vitest"
import {
  canvasBlob,
  loadStillPhotoSource,
} from "@workspace/raster-image/browser-canvas"
import Generator from "./client"
import { compose, neutral, thumbnail } from "./core/filter"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("omits neutral filters and uses control order", () => {
  expect(compose(neutral)).toBe("none")
  expect(
    compose({ ...neutral, blur: 2, sepia: 50, grayscale: 90, "hue-rotate": 30 })
  ).toBe("hue-rotate(30deg) grayscale(90%) sepia(50%) blur(2px)")
})

test("comparison leaves the code intact and adjusting resumes the preview", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} sample="sample.svg" />)
  const img = screen.getByRole("img")
  const checkbox = screen.getByRole("checkbox")
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(img.style.filter).toBe("contrast(110%) saturate(125%)")
  fireEvent.click(checkbox)
  expect(img.style.filter).toBe("none")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "filter: contrast(110%) saturate(125%);"
  )
  fireEvent.change(screen.getByRole("slider", { name: m.blur }), {
    target: { value: "3" },
  })
  expect(img.style.filter).toBe("contrast(110%) saturate(125%) blur(3px)")
  fireEvent.click(checkbox)
  click(m["hue-rotate"] + " +1deg")
  expect(img.style.filter).toBe(
    "contrast(110%) saturate(125%) hue-rotate(1deg) blur(3px)"
  )
  screen.getByText(
    "filter: contrast(110%) saturate(125%) hue-rotate(1deg) blur(3px);"
  )
  click(m["hue-rotate"] + " −1deg")
  expect(img.style.filter).toBe("contrast(110%) saturate(125%) blur(3px)")
  click(m.reset)
  screen.getByText("filter: none;")
  expect(img.style.filter).toBe("none")
})

test("releases decoded sources even if preview creation fails", async () => {
  const release = vi.fn()
  const file = new File([], "photo.jpg")
  vi.mocked(loadStillPhotoSource).mockResolvedValue({
    width: 2400,
    height: 900,
    image: new Image(),
    cleanup: release,
  })
  const context = vi
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(null)
  await expect(thumbnail(file)).rejects.toThrow("Canvas")
  const drawImage = vi.fn()
  context.mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D)
  vi.mocked(canvasBlob).mockResolvedValueOnce(null)
  await expect(thumbnail(file)).rejects.toThrow("Preview")
  expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 1200, 450)
  expect(release).toHaveBeenCalledTimes(2)
})

test("keeps the previous photo on a bad replacement and restores the sample", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  vi.mocked(loadStillPhotoSource)
    .mockResolvedValueOnce({ width: 10, height: 10, image: new Image() })
    .mockRejectedValueOnce(new Error("bad"))
  vi.mocked(canvasBlob).mockResolvedValueOnce(new Blob())
  vi.stubGlobal("URL", {
    createObjectURL: () => "blob:photo",
    revokeObjectURL: vi.fn(),
  })
  const { container } = render(<Generator messages={m} sample="sample.svg" />)
  const src = () => screen.getByRole("img").getAttribute("src")
  const input = container.querySelector("input[type=file]")!
  fireEvent.click(screen.getByText(m.choose))
  fireEvent.change(input, { target: { files: [] } })
  const open = () =>
    fireEvent.change(input, { target: { files: [new File([], "file.png")] } })
  open()
  await waitFor(() => expect(src()).toBe("blob:photo"))
  open()
  await screen.findByRole("alert")
  expect(src()).toBe("blob:photo")
  fireEvent.click(screen.getByText(m.sample))
  expect(src()).toBe("sample.svg")
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:photo")
})
