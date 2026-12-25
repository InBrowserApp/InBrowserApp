import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import GifCropper from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("crops the original in pixels and clears the old download on edits", () => {
  const file = new File(["GIF89a"], "demo.gif", { type: "image/gif" })
  const postMessage = vi.fn()
  class Worker {
    terminate = vi.fn()
    onmessage!: (event: { data: unknown }) => void
    postMessage(request: unknown) {
      postMessage(request)
      const data =
        postMessage.mock.calls.length === 1
          ? {
              kind: "source",
              info: { width: 640, height: 360, count: 2 },
              poster: file,
            }
          : { kind: "result", animation: file, poster: file }
      this.onmessage({ data })
    }
  }
  vi.stubGlobal("Worker", Worker)
  vi.stubGlobal(
    "URL",
    class extends URL {
      static override createObjectURL = () => "blob:demo"
      static override revokeObjectURL = vi.fn()
    }
  )
  HTMLElement.prototype.scrollIntoView = vi.fn()
  const { container } = render(<GifCropper lang="en" messages={m} />)
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.square))
  fireEvent.click(button(m.crop))
  expect(postMessage).toHaveBeenLastCalledWith({
    file,
    size: { x: 140, y: 0, width: 360, height: 360 },
  })
  fireEvent.click(button(m.square))
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "demo-cropped.gif"
  )
  fireEvent.change(screen.getByLabelText(m.x), { target: { value: "400" } })
  expect(screen.queryByRole("link")).toBeNull()
  expect(button(m.crop)).toHaveProperty("disabled", true)
  expect(screen.getByText(m.bounds)).toBeTruthy()
  fireEvent.click(button(m.reset))
  expect(screen.getByLabelText(m.width)).toHaveProperty("value", "512")
})
