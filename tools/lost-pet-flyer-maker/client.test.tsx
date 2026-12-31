import { afterEach, beforeEach, test, expect, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  loadStillPhotoSource,
  canvasBlob,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import { draw } from "./flyer"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
  canvasBlob: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const ctx = {
  font: "",
  fillText: vi.fn(),
  fillRect: vi.fn(),
  drawImage: vi.fn(),
  measureText: (s: string) => ({
    width: s.length * Number.parseFloat(ctx.font.slice(5)) * 0.6,
  }),
}
const photo = {
  width: 100,
  height: 200,
  image: {} as CanvasImageSource,
  cleanup: vi.fn(),
}
const fields = {
  headline: "MISSING",
  name: "Rio",
  details: "Black cat",
  seen: "Park",
  contact: "+1 555 0100",
}
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  vi.mocked(loadStillPhotoSource).mockResolvedValue(photo)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})
const setup = () => render(<Client messages={m} lang="en" />)
const button = (name: string) =>
  screen.getByRole("button", { name }) as HTMLButtonElement
function type(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
async function load(f = new File(["abc"], "Milo.jpg")) {
  await act(async () => {
    fireEvent.change(document.querySelector("input[type=file]")!, {
      target: { files: [f] },
    })
  })
}
test("fits the full photo and uses more space for the photo when details are blank", () => {
  const canvas = document.createElement("canvas")
  expect(draw(canvas, photo, fields, m.seen, true)).toEqual([])
  expect(ctx.fillText).toHaveBeenCalledWith("Last seen · Park", 750, 1615)
  const [, x, y, w, h] = ctx.drawImage.mock.calls[0]!
  expect(w * 2).toBe(h)
  expect(x + w / 2).toBe(750)
  expect(y).toBe(280)
  draw(
    canvas,
    photo,
    { ...fields, name: "", seen: "\u200b", details: "" },
    m.seen,
    false
  )
  expect(ctx.drawImage.mock.calls[1]![4]).toBeGreaterThan(h)
})
test("requires a contact and headline and restores the cleared photo until the next edit", async () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  setup()
  await load()
  const accepts = vi.mocked(loadStillPhotoSource).mock.calls[0]![2]!
  expect(accepts({ width: 8000, height: 5000 })).toBe(true)
  expect(accepts({ width: 8000, height: 5001 })).toBe(false)
  type(m.contact, "\u200b")
  expect(button(m.print).disabled).toBe(true)
  type(m.contact, fields.contact)
  type(m.headline, "")
  expect(button(m.download).disabled).toBe(true)
  type(m.headline, "X".repeat(150))
  expect(screen.getByRole("alert").textContent).toBe(m.tooLong)
  expect(button(m.print).disabled).toBe(true)
  fireEvent.change(screen.getByDisplayValue("X".repeat(150)), {
    target: { value: "Cat" },
  })
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(button(m.clear))
  expect(button(m.download).disabled).toBe(true)
  fireEvent.click(button(m.undo))
  expect(button(m.download).disabled).toBe(false)
  expect(screen.getByDisplayValue(fields.contact)).toBeTruthy()
  fireEvent.click(button(m.clear))
  type(m.name, "new")
  expect(photo.cleanup).toHaveBeenCalledOnce()
})
test("does not replace an existing photo after a bad file and reports failed downloads", async () => {
  setup()
  await load()
  type(m.contact, fields.contact)
  await load({ size: 21 * 1024 ** 2 } as File)
  expect(screen.getByRole("alert").textContent).toBe(m.photoError)
  expect(screen.getByText("Milo.jpg")).toBeTruthy()
  await load()
  vi.mocked(canvasBlob).mockResolvedValueOnce(null)
  fireEvent.click(button(m.download))
  await screen.findByText(m.failed)
  const blob = new Blob()
  vi.mocked(canvasBlob).mockResolvedValue(blob)
  await act(async () => {
    fireEvent.click(button(m.download))
  })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "lost-pet-flyer.jpg")
  expect(screen.queryByRole("alert")).toBeNull()
})
test("drops stale decodes and recovers from render failures", async () => {
  setup()
  let resolve!: (value: typeof photo) => void
  const first = new Promise<typeof photo>((r) => {
    resolve = r
  })
  let reject!: (e: Error) => void
  const second = new Promise<typeof photo>((_, r) => {
    reject = r
  })
  vi.mocked(loadStillPhotoSource)
    .mockReturnValueOnce(first)
    .mockReturnValueOnce(second)
  await load()
  await load()
  await load()
  await act(async () => {
    resolve(photo)
    reject(Error())
  })
  expect(photo.cleanup).toHaveBeenCalledOnce()
  ctx.drawImage.mockImplementationOnce(() => {
    throw Error()
  })
  type(m.contact, fields.contact)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  expect(button(m.download).disabled).toBe(true)
  type(m.name, "Cat")
  expect(button(m.download).disabled).toBe(false)
})

test("prints only guidance until ready and keeps international digit groups in order", async () => {
  setup()
  const sheet = document.querySelector(".pet-flyer-print")!
  type(m.contact, "private@example.org")
  expect(sheet.textContent).toBe(m.hint)
  type(m.contact, "")
  await load({ size: 22 * 1024 ** 2 } as File)
  fireEvent.click(button(m.clear))
  expect(button(m.clear).disabled).toBe(true)
  await load()
  type(m.contact, "\u200f+١ ٢٠٢ ۵۵۵ ٠١٤٨")
  expect(screen.getByDisplayValue("\u200f+١ ٢٠٢ ۵۵۵ ٠١٤٨")).toBeTruthy()
  expect(ctx.fillText).toHaveBeenCalledWith("+1 202 555 0148", 750, 1850)
  expect(sheet.querySelector("canvas")!.hidden).toBe(false)
  type(m.name, "W".repeat(120))
  expect(sheet.textContent).toBe(m.tooLong)
  expect(sheet.querySelector("canvas")!.hidden).toBe(true)
})

test("preserves native digits in an email address as it is typed", () => {
  setup()
  type(m.contact, "milo١")
  const input = screen.getByLabelText(m.contact) as HTMLInputElement
  type(m.contact, input.value + "@example.org")
  expect(input.value).toBe("milo١@example.org")
  expect(ctx.fillText).toHaveBeenCalledWith("milo١@example.org", 750, 1850)
})
