import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import PngOptimizerClient from "./client"
import { createPngOptimizationResult } from "./core/png-optimizer"

import messages from "./messages/en.json"

const { optimizePngFileMock, zip, download, terminate } = vi.hoisted(() => ({
  optimizePngFileMock: vi.fn(),
  zip: vi.fn(),
  download: vi.fn(),
  terminate: vi.fn(),
}))

vi.mock("./client/optimizer-worker", () => ({
  WORKER_UNAVAILABLE_ERROR: "PNG_OPTIMIZER_WORKER_UNAVAILABLE",
  optimizePngFile: optimizePngFileMock,
  terminatePngOptimizerWorker: terminate,
}))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: zip }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: download }))

function createPngFile(
  contents = "1234567890",
  name = "photo.png",
  type = "image/png"
) {
  return new File([contents], name, { type })
}

function uploadFiles(...files: File[]) {
  fireEvent.change(screen.getByTestId("png-optimizer-input"), {
    target: { files },
  })
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})

describe("PngOptimizerClient", () => {
  it("renders the empty upload and result states", () => {
    render(<PngOptimizerClient messages={messages} />)

    expect(screen.getByText(messages.dropzoneTitle)).toBeTruthy()
    expect(screen.getByText(messages.emptyResultTitle)).toBeTruthy()
    expect(
      screen.getByRole<HTMLButtonElement>("button", { name: "Optimize PNG" })
        .disabled
    ).toBe(true)
  })

  it("rejects non-PNG uploads immediately", () => {
    render(<PngOptimizerClient messages={messages} />)

    uploadFiles(createPngFile("jpg", "photo.jpg", "image/jpeg"))

    expect(screen.getByText("Could not optimize PNG")).toBeTruthy()
    expect(
      screen.getByText("Please choose a valid PNG image file.")
    ).toBeTruthy()
    expect(optimizePngFileMock).not.toHaveBeenCalled()
  })

  it("optimizes a selected PNG and exposes the download", async () => {
    vi.stubGlobal("URL", {
      createObjectURL: vi.fn(() => "blob:png"),
      revokeObjectURL: vi.fn(),
    })

    const file = createPngFile()
    const blob = new Blob(["1234"], { type: "image/png" })

    optimizePngFileMock.mockResolvedValueOnce(
      createPngOptimizationResult(file, blob, { level: 2 })
    )

    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(file)

    expect(await screen.findByText("photo.png")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Optimize PNG" }))

    expect(optimizePngFileMock).toHaveBeenCalledWith(
      file,
      {
        interlace: false,
        level: 2,
        optimiseAlpha: true,
      },
      expect.any(AbortSignal)
    )
    expect(await screen.findByText("Saved: 6 B (60%)")).toBeTruthy()

    const downloadLink = await screen.findByRole("link", {
      name: messages.downloadOptimizedLabel,
    })

    expect(downloadLink.getAttribute("download")).toBe("photo-optimized.png")
    expect(downloadLink.getAttribute("href")).toBe("blob:png")
  })

  it("shows the worker unavailable error", async () => {
    optimizePngFileMock.mockRejectedValueOnce(
      new Error("PNG_OPTIMIZER_WORKER_UNAVAILABLE")
    )

    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(createPngFile())
    fireEvent.click(screen.getByRole("button", { name: "Optimize PNG" }))

    await waitFor(() => {
      expect(
        screen.getByText(
          "This browser cannot start the PNG optimization worker."
        )
      ).toBeTruthy()
    })
  })

  it("clears selected file and results", async () => {
    vi.stubGlobal("URL", {
      createObjectURL: vi.fn(() => "blob:png"),
      revokeObjectURL: vi.fn(),
    })

    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(createPngFile())

    expect(await screen.findByText("photo.png")).toBeTruthy()

    fireEvent.click(
      screen.getByRole("button", { name: messages.clearFileLabel })
    )

    expect(screen.queryByText("photo.png")).toBeNull()
    expect(screen.getByText(messages.dropzoneTitle)).toBeTruthy()
  })

  it("optimizes a batch sequentially and archives only successful outputs", async () => {
    const good = createPngFile("12345678", "icon.png")
    const larger = createPngFile("1234", "icon-optimized.png")
    const duplicate = createPngFile("12345678", "icon.PNG")
    const broken = createPngFile("not png", "broken.png")
    const packed = new Blob(["zip"], { type: "application/zip" })
    zip.mockResolvedValue(packed)
    optimizePngFileMock.mockImplementation(async (file: File) => {
      if (file === broken) throw new Error("damaged")
      return createPngOptimizationResult(file, new Blob(["12345"]), {})
    })

    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(good, larger, broken, duplicate)
    fireEvent.click(
      screen.getByRole("button", { name: messages.optimizeButtonLabel })
    )
    await screen.findByText(messages.keptOriginal)
    expect(
      await screen.findByText(messages.optimizationFailedError)
    ).toBeTruthy()
    await screen.findByText("Processed 4 of 4")
    expect(optimizePngFileMock.mock.calls.map(([file]) => file)).toEqual([
      good,
      larger,
      broken,
      duplicate,
    ])
    fireEvent.click(
      screen.getByRole("button", { name: messages.batchDownload })
    )
    await waitFor(() =>
      expect(download).toHaveBeenCalledWith(packed, "optimized-pngs.zip")
    )
    const outputs = zip.mock.calls[0]![0] as { path: string; file: File }[]
    expect(outputs.map(({ path }) => path)).toEqual([
      "icon-optimized.png",
      "icon-optimized (2).png",
      "icon-optimized (3).png",
    ])
    expect(await outputs[1]!.file.text()).toBe("1234")
  })

  it("keeps completed images and prevents stale results after stopping and replacing files", async () => {
    const first = createPngFile("12345678", "first.png")
    const second = createPngFile("12345678", "second.png")
    optimizePngFileMock
      .mockResolvedValueOnce(
        createPngOptimizationResult(first, new Blob(["1234"]), {})
      )
      .mockImplementationOnce(
        (_file, _options, signal: AbortSignal) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener("abort", () => reject(signal.reason))
          })
      )
    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(first, second)
    fireEvent.click(
      screen.getByRole("button", { name: messages.optimizeButtonLabel })
    )
    await waitFor(() => expect(optimizePngFileMock).toHaveBeenCalledTimes(2))
    fireEvent.click(
      screen.getByRole("button", { name: messages.cancelButtonLabel })
    )
    await waitFor(() =>
      expect(
        screen.getByRole<HTMLButtonElement>("button", {
          name: messages.batchDownload,
        }).disabled
      ).toBe(false)
    )
    expect(terminate).toHaveBeenCalledOnce()
    uploadFiles(createPngFile("12345678", "replacement.png"))
    expect(screen.queryByText(first.name)).toBeNull()
    expect(screen.getByText("replacement.png")).toBeTruthy()
  })

  it("cancels a pending ZIP download when settings change", async () => {
    let finish!: (blob: Blob) => void
    zip.mockImplementationOnce(
      () => new Promise((resolve) => (finish = resolve))
    )
    optimizePngFileMock.mockImplementation(async (file: File) =>
      createPngOptimizationResult(file, new Blob(["1234"]), {})
    )
    render(<PngOptimizerClient messages={messages} />)
    uploadFiles(
      createPngFile("12345678", "first.png"),
      createPngFile("12345678", "second.png")
    )
    fireEvent.click(
      screen.getByRole("button", { name: messages.optimizeButtonLabel })
    )
    await screen.findByText("Processed 2 of 2")
    fireEvent.click(
      screen.getByRole("button", { name: messages.batchDownload })
    )
    expect(zip).toHaveBeenCalledOnce()
    const signal = zip.mock.calls[0]![2] as AbortSignal
    fireEvent.change(
      screen.getByRole("spinbutton", { name: messages.levelLabel }),
      { target: { value: "3" } }
    )
    expect(signal.aborted).toBe(true)
    await act(async () => finish(new Blob(["stale ZIP"])))
    expect(download).not.toHaveBeenCalled()
    expect(
      screen.getByRole<HTMLButtonElement>("button", {
        name: messages.batchDownload,
      }).disabled
    ).toBe(true)
  })
})
