/// <reference lib="es2024.promise" />
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Editor from "./client"
import { openImage, caption } from "./core/caption"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 600,
  height: 400,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const encode = vi.mocked(canvasBlob)

const ink = vi.fn()
function surface(width = 600, height = 400) {
  return {
    canvas: { width, height },
    clearRect: vi.fn(),
    drawImage: vi.fn(),
    strokeText: vi.fn(),
    fillText: ink,
    measureText: (text: string) => ({
      width: text.length * 10,
      actualBoundingBoxLeft: text.length * 5,
      actualBoundingBoxRight: text.length * 5,
      actualBoundingBoxAscent: 8,
      actualBoundingBoxDescent: 2,
    }),
  } as unknown as CanvasRenderingContext2D
}
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(surface())
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
function setup() {
  const { container } = render(<Editor lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("wraps words, newlines and long grapheme sequences within their band", () => {
  const ctx = surface(128, 600)
  expect(
    caption(ctx, "One two three\n🎉".repeat(2), true, "small", false)
  ).toBe(true)
  expect(caption(ctx, "short " + "x".repeat(16), true, "small", false)).toBe(
    true
  )
  expect(ink.mock.calls[0]![0]).toBe("One two")
  ink.mockClear()
  expect(caption(ctx, "🎉".repeat(13), false, "large", true)).toBe(true)
  expect(ink.mock.calls.map(([s]) => s).join("")).toBe("🎉".repeat(13))
  expect(
    ink.mock.calls.every(([s, , y]) => s.length % 2 === 0 && y > 300)
  ).toBe(true)
  expect(caption(ctx, "x".repeat(241), true, "small", false)).toBe(false)
  expect(caption(ctx, "a\n".repeat(50), true, "large", false)).toBe(false)
  expect(caption(surface(128, 128), "hello", true, "small", false)).toBe(true)
})
test("rejects oversized or tiny photos and releases their bitmaps", async () => {
  for (const [width, height] of [
    [64, 128],
    [5000, 5000],
    [8193, 500],
  ] as const) {
    load.mockResolvedValueOnce({ ...source, width, height })
    await expect(openImage(file)).rejects.toThrow("Unsupported dimensions")
  }
  expect(source.cleanup).toHaveBeenCalledTimes(3)
})
test("opens the original example, updates captions and retries PNG encoding", async () => {
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 1200
      naturalHeight = 900
      async decode() {}
    }
  )
  setup()
  click(m.example)
  await screen.findByLabelText(m.top)
  expect(ink).toHaveBeenCalledWith(m.sampleTop, 300, expect.any(Number))
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.top))
  expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.change(screen.getByLabelText(m.top), {
    target: { value: "x".repeat(241) },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.tooLong)
  expect(screen.getByLabelText(m.top).getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByLabelText(m.bottom).getAttribute("aria-invalid")).toBe(
    "false"
  )
  fireEvent.change(screen.getByLabelText(m.top), { target: { value: "Hello" } })
  fireEvent.change(screen.getByLabelText(m.bottom), {
    target: { value: "World" },
  })
  click(m.large)
  fireEvent.click(screen.getByRole("checkbox"))
  encode.mockResolvedValueOnce(null)
  click(m.download)
  await screen.findByText(m.saveError)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "meme.png")
  )
})
test("retains the last good image after a failed upload and discards late reads", async () => {
  const pick = setup()
  const slow = Promise.withResolvers<LoadedImageSource>()
  const cleanup = vi.fn()
  load.mockReturnValueOnce(slow.promise)
  pick()
  fireEvent.paste(document, { clipboardData: { files: [file] } })
  await screen.findByText(file.name)
  await act(async () => slow.resolve({ ...source, cleanup }))
  expect(cleanup).toHaveBeenCalledOnce()
  load.mockRejectedValueOnce(new Error())
  pick()
  await screen.findByText(m.failed)
  expect(screen.getByLabelText(m.top)).toBeTruthy()
  fireEvent.paste(screen.getByLabelText(m.top), {
    clipboardData: { files: [file], types: ["text/plain"] },
  })
  expect(load).toHaveBeenCalledTimes(3)
})
test("rejects a single oversized grapheme rather than clipping it", () => {
  expect(
    caption(surface(128, 128), "a" + "\u0301".repeat(40), true, "small", false)
  ).toBe(false)
})

test("always tries the smallest size when 14 lines fit only at 23 px", () => {
  const ctx = surface(1200, 900)
  for (const size of ["small", "medium", "large"] as const) {
    expect(
      caption(ctx, Array(14).fill("A").join("\n"), true, size, false)
    ).toBe(true)
    expect(ctx.font).toContain("23px")
  }
})
