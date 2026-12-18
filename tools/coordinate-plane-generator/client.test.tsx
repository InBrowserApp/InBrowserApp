import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import CoordinatePlaneGenerator from "./client"
import { initial, plane } from "./core/plane"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const choose = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("uses equal axis scales and leaves room for negative labels", () => {
  const d = plane(initial)
  expect(d.grid).toHaveLength(40)
  expect(d.axes).toContainEqual([20, 360, 700, 360])
  expect(d.axes).toContainEqual([360, 700, 360, 20])
  expect(d.grid).toContainEqual([264, 40, 264, 680])
  expect(d.grid).toContainEqual([40, 296, 680, 296])
  expect(d.labels.filter((label) => label.text === "0")).toHaveLength(1)
  const dense = plane({ ...initial, range: 20 })
  expect(dense.grid).toHaveLength(80)
  expect(dense.step).toBe(2)
  expect(dense.labels.filter((l) => l.text === "−20")).toHaveLength(2)
})
test("exports just the configured plane without hidden numbers", async () => {
  render(<CoordinatePlaneGenerator title="Coordinate plane" messages={m} />)
  click(m.zoomIn)
  const viewport = screen.getByRole("region")
  expect(viewport.tabIndex).toBe(0)
  choose(m.quadrants, "first")
  expect(viewport.scrollLeft).toBe(0)
  choose(m.quadrants, "four")
  click(m.zoomOut)
  expect(viewport.hasAttribute("tabindex")).toBe(false)
  choose(m.range, "20")
  expect(screen.getByRole("status").textContent).toBe(
    m.spacing.replace("{step}", "2")
  )
  choose(m.quadrants, "first")
  expect(screen.getByRole("status").textContent).toBe(m.every)
  choose(m.numbers, "fives")
  const img = screen.getByRole("img")
  expect(img.textContent).toBe("xy055101015152020")
  choose(m.numbers, "none")
  expect(img.textContent).toBe("xy")
  click(m.svg)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("coordinate-plane.svg")
  const xml = await blob.text()
  expect(xml).toContain(m.blank)
  expect(xml).not.toContain("−20")
})
test("recovers from download failure and exports a four-grid Letter PDF", async () => {
  render(<CoordinatePlaneGenerator title="Coordinate plane" messages={m} />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error()
  })
  click(m.pdf)
  expect(screen.getByText(m.preparing)).toBeTruthy()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  choose(m.paper, "Letter")
  expect(screen.queryByRole("alert")).toBeNull()
  choose(m.copies, "4")
  choose(m.quadrants, "first")
  click(m.pdf)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.objectContaining({ type: "application/pdf" }),
      "coordinate-planes-Letter.pdf"
    )
  )
})
