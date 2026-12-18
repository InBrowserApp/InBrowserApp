/// <reference lib="es2024.promise" />
import { afterEach, test, expect, vi } from "vitest"
import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import * as slides from "@workspace/picture-slides"
import { prepare, maxBytes } from "./core/album"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./core/album", () => ({
  prepare: vi.fn(),
  maxBytes: 40 * 1024 * 1024,
}))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})
const picture = { width: 10, height: 20, data: "data:image/png;base64,AA==" }
const result = { file: new Blob(), ratio: 1 }
function setup() {
  vi.mocked(prepare).mockResolvedValue(picture)
  const { container } = render(<Client lang="en" messages={m} />)
  return (...names: string[]) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: names.map((n) => new File(["image"], n)) },
    })
}
test("adds, reorders and exports a localized deck, then removes and clears", async () => {
  const write = vi.spyOn(slides, "writeDeck").mockResolvedValue(result)
  const add = setup()
  add("one.png", "two.png")
  await screen.findByText("two.png")
  add("three.png")
  await screen.findByText("three.png")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "match" } })
  fireEvent.click(screen.getByLabelText("Move earlier · Slide 2 of 3"))
  fireEvent.click(screen.getByLabelText("Move later · Slide 2 of 3"))
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(result.file, "slides.pptx")
  )
  const [photos, layout, label] = write.mock.calls[0]!
  expect(photos).toMatchObject([
    { name: "two.png" },
    { name: "three.png" },
    { name: "one.png" },
  ])
  expect(layout).toBe("match")
  expect(label(2, 3)).toBe("Slide 2 of 3")
  fireEvent.click(screen.getByLabelText("Remove · Slide 2 of 3"))
  expect(screen.queryByText("three.png")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("list")).toBeNull()
})
test("keeps good files on failures and respects count and size caps", async () => {
  const add = setup()
  vi.mocked(prepare).mockRejectedValueOnce(new Error())
  vi.spyOn(slides, "pictureBytes")
    .mockReturnValueOnce(maxBytes + 1)
    .mockReturnValue(1)
  add("invalid", "large", "good")
  await screen.findByText("good")
  expect(screen.getByRole("alert").textContent).toContain("invalid, large")
  add(...Array.from({ length: 49 }, (_, i) => "img" + i))
  await screen.findByText("img38")
  expect(screen.getAllByRole("listitem")).toHaveLength(40)
  expect(screen.getByRole("alert").textContent).toContain("img39")
  expect(screen.getByRole("alert").textContent).toContain("(10)")
  expect(screen.getByRole("alert").textContent).toContain("+6")
  expect(screen.getByRole("alert").textContent).not.toContain("img43")
  vi.spyOn(slides, "writeDeck").mockRejectedValue(new Error())
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.failed)
  expect(downloadBlob).not.toHaveBeenCalled()
})
test("cancelling prevents a late read or download", async () => {
  const add = setup()
  const pending = Promise.withResolvers<typeof picture>()
  vi.mocked(prepare).mockReturnValueOnce(pending.promise)
  add("late")
  fireEvent.click(screen.getByText(m.cancel))
  pending.resolve(picture)
  add("current")
  await screen.findByText("current")
  expect(screen.queryByText("late")).toBeNull()
  vi.spyOn(slides, "writeDeck").mockResolvedValue(result)
  fireEvent.click(screen.getByText(m.download))
  fireEvent.click(screen.getByText(m.cancel))
  await Promise.resolve()
  expect(downloadBlob).not.toHaveBeenCalled()
})
