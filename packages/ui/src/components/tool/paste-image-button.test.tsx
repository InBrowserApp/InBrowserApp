import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { PasteImageButton } from "./paste-image-button"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function renderPasteButton(onImage = vi.fn()) {
  render(
    <>
      <input aria-label="Text input" />
      <PasteImageButton
        label="Paste image"
        fallback="Paste using the keyboard or choose a file."
        onImage={onImage}
      />
    </>
  )
  return onImage
}

it("accepts an image from keyboard paste and leaves editable inputs alone", () => {
  const onImage = renderPasteButton()
  const image = new File(["image"], "clip.png", { type: "image/png" })
  const clipboardData = { files: [image] }

  fireEvent.paste(screen.getByRole("textbox"), { clipboardData })
  expect(onImage).not.toHaveBeenCalled()
  fireEvent.paste(document.body, { clipboardData })
  expect(onImage).toHaveBeenCalledExactlyOnceWith(image)
})

it("reads a clipboard image when the button is activated", async () => {
  const image = new Blob(["image"], { type: "image/png" })
  const read = vi
    .fn()
    .mockResolvedValue([
      { types: ["text/plain"] },
      { types: ["image/png"], getType: vi.fn().mockResolvedValue(image) },
    ])
  vi.spyOn(navigator, "clipboard", "get").mockReturnValue({
    read,
  } as unknown as Clipboard)
  const onImage = renderPasteButton()

  fireEvent.click(screen.getByRole("button", { name: "Paste image" }))
  await vi.waitFor(() => expect(onImage).toHaveBeenCalledTimes(1))
  const file = onImage.mock.calls[0]![0] as File
  expect(file.name).toBe("screenshot.png")
  expect(file.type).toBe("image/png")
})

it("shows the upload alternative when clipboard read is denied", async () => {
  vi.spyOn(navigator, "clipboard", "get").mockReturnValue({
    read: vi.fn().mockRejectedValue(new DOMException("Permission denied")),
  } as unknown as Clipboard)
  const onImage = renderPasteButton()

  fireEvent.click(screen.getByRole("button", { name: "Paste image" }))
  expect(await screen.findByRole("status")).toBeTruthy()
  expect(onImage).not.toHaveBeenCalled()
})
