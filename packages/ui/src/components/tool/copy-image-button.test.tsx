import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { CopyImageButton } from "./copy-image-button"

const messages = {
  copyImage: "Copy image",
  imageCopied: "PNG copied",
  imageCopyError: "Clipboard unavailable. Download the image instead.",
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it("writes a PNG through ClipboardItem, including async encoding", async () => {
  const png = new Blob(["pixels"], { type: "image/png" })
  const renderPng = vi.fn().mockResolvedValue(png)
  const item = vi.fn(function (images: Record<string, Promise<Blob>>) {
    return { images }
  })
  vi.stubGlobal("ClipboardItem", item)
  const write = vi.fn().mockResolvedValue(undefined)
  vi.spyOn(navigator, "clipboard", "get").mockReturnValue({
    write,
  } as unknown as Clipboard)
  render(<CopyImageButton image={renderPng} messages={messages} />)

  fireEvent.click(screen.getByRole("button", { name: messages.copyImage }))
  expect(await screen.findByText(messages.imageCopied)).toBeTruthy()
  expect(write).toHaveBeenCalledTimes(1)
  expect(await item.mock.calls[0]![0]["image/png"]).toBe(png)
})

it("shows the download alternative when the browser denies the write", async () => {
  vi.stubGlobal("ClipboardItem", class {})
  const png = new Blob([], { type: "image/png" })
  vi.spyOn(navigator, "clipboard", "get").mockReturnValue({
    write: vi.fn().mockRejectedValue(new DOMException("Permission denied")),
  } as unknown as Clipboard)
  render(<CopyImageButton image={png} messages={messages} />)

  fireEvent.click(screen.getByRole("button", { name: messages.copyImage }))
  expect(await screen.findByText(messages.imageCopyError)).toBeTruthy()
})
