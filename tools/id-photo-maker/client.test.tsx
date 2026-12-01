import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import {
  loadImageSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import IdPhotoMaker from "./client"
import { photoJpeg, sheetJpeg, sheetPdf } from "./export"
import messages from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", { spy: true })
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./export", { spy: true })

const output = new Blob(["output"])
const createSource = () => ({
  image: new Image(),
  width: 800,
  height: 600,
  cleanup: vi.fn(),
})
const file = (name = "portrait.jpg") =>
  new File(["source"], name, { type: "image/jpeg" })

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(loadImageSource).mockImplementation(async () => createSource())
  vi.mocked(photoJpeg).mockResolvedValue(output)
  vi.mocked(sheetJpeg).mockResolvedValue(output)
  vi.mocked(sheetPdf).mockResolvedValue(output)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
    drawImage: vi.fn(),
    strokeRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const button = (name: string) => screen.getByRole("button", { name })

function setup() {
  const view = render(<IdPhotoMaker messages={messages} lang="en" />)
  const chooser =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  return {
    ...view,
    pick: (image = file()) =>
      fireEvent.change(chooser, { target: { files: [image] } }),
  }
}

async function open() {
  const view = setup()
  view.pick()
  await screen.findByText("portrait.jpg")
  return view
}

it("loads a photo and downloads the individual JPG and two print sheet formats", async () => {
  const view = setup()
  expect(button(messages.chooseFile)).toBeTruthy()
  expect(
    screen.queryByRole("button", { name: messages.downloadPdf })
  ).toBeNull()
  view.pick()
  await screen.findByText("portrait.jpg")
  expect(screen.getByText(/Photos per sheet:.*6/)).toBeTruthy()

  for (const [label, name] of [
    [messages.downloadJpg, "portrait-id-photo.jpg"],
    [messages.downloadPdf, "portrait-print-sheet.pdf"],
    [messages.downloadSheetJpg, "portrait-print-sheet.jpg"],
  ]) {
    fireEvent.click(button(label!))
    await waitFor(() => expect(downloadBlob).toHaveBeenCalledWith(output, name))
  }
  expect(photoJpeg).toHaveBeenCalledTimes(2)
  expect(sheetPdf).toHaveBeenCalledOnce()
  expect(sheetJpeg).toHaveBeenCalledOnce()
})

it("lets users zoom, move by keyboard, and reset the crop", async () => {
  await open()
  const slider = screen.getByRole("slider", { name: messages.zoom })
  const frame = screen.getByRole("group", { name: messages.framing })
  fireEvent.keyDown(frame, { key: "Tab" })
  fireEvent.change(slider, { target: { value: "2" } })
  fireEvent.keyDown(frame, { key: "ArrowRight", shiftKey: true })
  fireEvent.keyDown(frame, { key: "ArrowDown" })
  fireEvent.click(button(messages.downloadJpg))
  await waitFor(() => expect(photoJpeg).toHaveBeenCalled())
  const [, rect] = vi.mocked(photoJpeg).mock.calls[0]!
  expect(rect.height).toBe(300)
  expect(rect.y).toBeCloseTo(144)
  fireEvent.click(button(messages.reset))
  expect(slider.getAttribute("aria-valuetext")).toBe("100%")
})

it("preserves the editor after a failed replacement or export", async () => {
  const view = await open()
  vi.mocked(loadImageSource).mockRejectedValueOnce(new Error("bad photo"))
  view.pick(file("broken.jpg"))
  await screen.findByText(messages.loadError)
  expect(screen.getByText("portrait.jpg")).toBeTruthy()
  vi.mocked(photoJpeg).mockRejectedValueOnce(new Error("export failed"))
  fireEvent.click(button(messages.downloadJpg))
  await screen.findByText(messages.exportError)
  fireEvent.click(button(messages.downloadJpg))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(output, "portrait-id-photo.jpg")
  )
  expect(screen.queryByText(messages.exportError)).toBeNull()
})

it("releases images when they are replaced or a delayed decode finishes out of order", async () => {
  const view = setup()
  const old = createSource()
  const newer = createSource()
  let resolveOld!: (source: LoadedImageSource) => void
  vi.mocked(loadImageSource)
    .mockReturnValueOnce(
      new Promise((resolve) => {
        resolveOld = resolve
      })
    )
    .mockResolvedValueOnce(newer)
  view.pick(file("old.jpg"))
  expect(screen.getByRole("status").textContent).toBe(messages.loadingPhoto)
  view.pick(file("newer.jpg"))
  await screen.findByText("newer.jpg")
  await act(async () => resolveOld(old))
  expect(old.cleanup).toHaveBeenCalledOnce()
  expect(screen.queryByText("old.jpg")).toBeNull()

  view.pick(file("last.jpg"))
  await screen.findByText("last.jpg")
  expect(newer.cleanup).toHaveBeenCalledOnce()
})

it("allows custom photo sizes and keeps the individual JPG available when the print sheet is too small", async () => {
  await open()
  fireEvent.keyDown(
    screen.getByRole("combobox", { name: messages.photoSize }),
    {
      key: "ArrowDown",
    }
  )
  fireEvent.click(
    await screen.findByRole("option", { name: messages.customSize })
  )
  const width = screen.getByRole("spinbutton", { name: messages.width })
  const height = screen.getByRole("spinbutton", { name: messages.height })
  fireEvent.change(width, { target: { value: "150" } })
  fireEvent.change(height, { target: { value: "50.8" } })
  expect(screen.getByText(messages.noFit)).toBeTruthy()
  expect(button(messages.downloadJpg)).toBeTruthy()
  fireEvent.keyDown(
    screen.getByRole("combobox", { name: messages.paperSize }),
    {
      key: "ArrowDown",
    }
  )
  fireEvent.click(await screen.findByRole("option", { name: "A4" }))
  expect(button(messages.downloadPdf)).toBeTruthy()
  fireEvent.change(width, { target: { value: "0" } })
  expect(
    screen.queryByRole("button", { name: messages.downloadJpg })
  ).toBeNull()
})
