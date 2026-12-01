import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import TestImageExport from "./test-image-export"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

function launch() {
  const { container } = render(
    <TestImageExport
      color={{ name: "blue", hex: "#0000ff" }}
      messages={messages}
    />
  )
  container.querySelector("details")!.open = true
  return {
    width: screen.getByRole("spinbutton", { name: messages.imageWidth }),
    height: screen.getByRole("spinbutton", { name: messages.imageHeight }),
    download: screen.getByRole("button", { name: messages.downloadPng }),
  }
}

function mockContext() {
  const context = { fillStyle: "", fillRect: vi.fn() }
  const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext")
  getContext.mockReturnValue(context as unknown as CanvasRenderingContext2D)
  return { context, getContext }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.mocked(downloadBlob).mockReset()
})

describe("dead pixel PNG export", () => {
  it("downloads the selected solid color at the chosen dimensions", async () => {
    const { context, getContext } = mockContext()
    const png = new Blob(["image"], { type: "image/png" })
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
      function (this: HTMLCanvasElement, callback, type) {
        expect([this.width, this.height, type]).toEqual([
          1080,
          1920,
          "image/png",
        ])
        callback(png)
      }
    )
    const { width, height, download } = launch()
    fireEvent.change(width, { target: { value: "1080" } })
    fireEvent.change(height, { target: { value: "1920" } })
    fireEvent.click(download)
    await waitFor(() =>
      expect(downloadBlob).toHaveBeenCalledWith(
        png,
        "dead-pixel-blue-1080x1920.png"
      )
    )
    expect(getContext).toHaveBeenCalledWith("2d", { alpha: false })
    expect(context.fillStyle).toBe("#0000ff")
    expect(context.fillRect).toHaveBeenCalledWith(0, 0, 1080, 1920)
  })

  it.each([
    ["1.5", "1080"],
    ["8193", "1"],
    ["1920", "0"],
    ["4097", "4096"],
  ])(
    "rejects unsupported dimensions %s by %s before allocating a canvas",
    (wide, high) => {
      const { getContext } = mockContext()
      const { width, height, download } = launch()
      fireEvent.change(width, { target: { value: wide } })
      fireEvent.change(height, { target: { value: high } })
      fireEvent.click(download)
      expect(screen.getByRole("alert").textContent).toBe(
        messages.invalidDimensions
      )
      expect(getContext).not.toHaveBeenCalled()
      expect(downloadBlob).not.toHaveBeenCalled()
    }
  )

  it("keeps the dimensions and allows a retry when the canvas or encoder fails", async () => {
    const { getContext } = mockContext()
    getContext.mockReturnValueOnce(null)
    const png = new Blob(["image"], { type: "image/png" })
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
      .mockImplementationOnce((callback) => callback(null))
      .mockImplementationOnce((callback) => callback(png))
    const { width, height, download } = launch()
    fireEvent.click(download)
    expect(screen.getByRole("alert").textContent).toBe(messages.exportFailed)
    fireEvent.click(download)
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(messages.exportFailed)
    )
    expect(
      [width, height].map((field) => (field as HTMLInputElement).value)
    ).toEqual(["1920", "1080"])
    fireEvent.click(download)
    await waitFor(() =>
      expect(downloadBlob).toHaveBeenCalledWith(
        png,
        "dead-pixel-blue-1920x1080.png"
      )
    )
    expect(screen.queryByRole("alert")).toBeNull()
  })
})
