import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

const {
  loadStillPhotoSource,
  scanScreenshots,
  exportScreenshots,
  downloadBlob,
} = vi.hoisted(() => ({
  loadStillPhotoSource: vi.fn(),
  scanScreenshots: vi.fn(),
  exportScreenshots: vi.fn(),
  downloadBlob: vi.fn(),
}))

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource,
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))
vi.mock("./scan", () => ({ scanScreenshots }))
vi.mock("./export", () => ({ exportScreenshots }))

const png = (name: string) => new File(["image"], name, { type: "image/png" })
const button = (name: string) =>
  screen.getByRole("button", { name }) as HTMLButtonElement

function setup() {
  const view = render(<Client lang="en" messages={messages} />)
  const input =
    view.container.querySelector<HTMLInputElement>('input[type="file"]')!
  return (files: File[]) => fireEvent.change(input, { target: { files } })
}

beforeEach(() => {
  loadStillPhotoSource.mockReset().mockResolvedValue({ cleanup: vi.fn() })
  scanScreenshots.mockReset().mockResolvedValue(false)
  exportScreenshots
    .mockReset()
    .mockResolvedValue({ blob: new Blob(), name: "result.zip" })
  downloadBlob.mockReset()
})

afterEach(cleanup)

describe("batch screenshot review", () => {
  it("adds valid images and preserves them when another file cannot open", async () => {
    loadStillPhotoSource.mockRejectedValueOnce(new Error("invalid"))
    setup()([png("broken.png"), png("good.png")])
    await screen.findByText(messages.invalidImages)
    expect(screen.getByRole("heading", { name: "good.png" })).toBeDefined()
    expect(button(messages.downloadPng).disabled).toBe(true)
  })

  it("scans, previews and confirms each image before exporting, then reopens review after an edit", async () => {
    scanScreenshots.mockImplementation(
      async (targets, _lang, _signal, progress, result) => {
        for (const { id } of targets) {
          progress(id + 1)
          result(id, [
            {
              kind: "email",
              rect: { left: 0.2, top: 0.3, right: 0.4, bottom: 0.4 },
            },
          ])
        }
        return false
      }
    )
    setup()([png("first.png"), png("second.png")])
    await screen.findByRole("heading", { name: "first.png" })
    fireEvent.click(button(messages.scan))
    await screen.findByText("1. Email address")
    expect(button(messages.downloadZip).disabled).toBe(true)
    fireEvent.click(button(messages.original))
    expect(button(messages.original).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(button(messages.confirmNext))
    expect(screen.getByRole("heading", { name: "second.png" })).toBeDefined()
    expect(button(messages.original).getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(button(messages.confirm))
    fireEvent.click(button(messages.downloadZip))
    await waitFor(() =>
      expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "result.zip")
    )
    expect(
      exportScreenshots.mock.calls[0]![0].map(
        ({ file }: { file: File }) => file.name
      )
    ).toEqual(["first.png", "second.png"])
    fireEvent.click(button("Remove cover 1"))
    expect(button(messages.downloadZip).disabled).toBe(true)
    expect(button(messages.confirm).disabled).toBe(false)
  })

  it("can retry a failed scan and still confirm images manually", async () => {
    scanScreenshots.mockResolvedValueOnce(true)
    setup()([png("good.png")])
    await screen.findByRole("heading", { name: "good.png" })
    fireEvent.click(button(messages.scan))
    await screen.findByText(messages.scanFailed)
    expect(button(messages.scan).disabled).toBe(false)
    fireEvent.click(button(messages.confirm))
    expect(button(messages.downloadPng).disabled).toBe(false)
  })
})
