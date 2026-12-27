import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const field = (label: string) =>
  screen.getByLabelText<HTMLInputElement>(new RegExp(label))
const edit = (label: string, value: string) =>
  fireEvent.change(field(label), { target: { value } })
const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))

test("keeps independent unit drafts and clears old plans on incomplete or invalid input", () => {
  render(<Calculator lang="de" messages={m} />)
  expect(field(m.seam).value).toBe("0,5")
  expect(screen.getByText("3⅞ yd / 3,5 m")).toBeTruthy()
  edit(m.width, "72")
  expect(screen.getByText(m.same)).toBeTruthy()
  edit(m.unit, "cm")
  expect(field(m.seam).value).toBe("1,2")
  expect(screen.getByText("3¾ yd / 3,4 m")).toBeTruthy()
  edit(m.unit, "in")
  expect(field(m.width).value).toBe("72")
  edit(m.seam, "0.5")
  expect(screen.getByRole("alert").textContent).toBe(m.allowance)
  expect(screen.queryByRole("img")).toBeNull()
  click(m.reset)
  expect(document.activeElement).toBe(field(m.width))
  expect(screen.getAllByText(m.missing)).toHaveLength(2)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.example)
  expect(screen.getAllByRole("img")).toHaveLength(2)
  expect(screen.getByText(m.shorter)).toBeTruthy()
})
test("draws all joined panels and copies the selected dimensions with their units", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const images = screen.getAllByRole("img")
  for (const img of images) expect(img.querySelectorAll("rect")).toHaveLength(3)
  const outlines = images.map((img) =>
    ["width", "height"].map((attr) =>
      img.querySelector("rect:last-child")!.getAttribute(attr)
    )
  )
  expect(outlines[0]).toEqual(outlines[1])
  click(m.copy + " · " + m.horizontal)
  await waitFor(() => expect(screen.getByText(m.copied)).toBeTruthy())
  const text = write.mock.calls[0]![0]
  for (const item of [
    m.horizontal,
    "68 × 80 in",
    "68 × 83 in",
    "136 in",
    "3⅞ yd / 3.5 m",
    m.note,
  ])
    expect(text).toContain(item)
  expect(text).not.toContain("160 in")
  edit(m.width, "10")
  edit(m.length, "20")
  expect(screen.getByText("½ yd / 0.5 m")).toBeTruthy()
  edit(m.fabric, "108")
  expect(screen.queryByText(m.copied)).toBeNull()
  expect(screen.getAllByRole("img")[0]!.querySelectorAll("rect")).toHaveLength(
    2
  )
  edit(m.width, "60")
  edit(m.fabric, "1")
  expect(screen.getAllByText(m.narrow)).toHaveLength(2)
  expect(screen.queryByRole("img")).toBeNull()
})
test("keeps panel strokes within narrow strips at the layout limit", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.extra, "0")
  edit(m.seam, "0")
  edit(m.fabric, "1")
  edit(m.width, "1000")
  const panel = screen.getAllByRole("img")[0]!
  expect(panel.querySelectorAll("rect")).toHaveLength(1001)
  const strip = panel.querySelector("rect")!
  expect(Number(strip.getAttribute("stroke-width"))).toBeLessThan(
    Number(strip.getAttribute("width"))
  )
  edit(m.width, "1000.001")
  expect(screen.getByText(m.limit)).toBeTruthy()
  expect(screen.getAllByRole("img")).toHaveLength(1)
})
test("handles RTL copy, failed attempts and a valid alternative when only one layout fits", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValueOnce(Error())
    .mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  edit(m.seam, "21")
  edit(m.width, "34")
  expect(screen.getByText(m.narrow)).toBeTruthy()
  expect(screen.getAllByRole("img")).toHaveLength(1)
  const button = screen.getByRole("button", {
    name: m.copy + " · " + m.vertical,
  })
  fireEvent.click(button)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  fireEvent.click(button)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[1]![0]).toContain("\u206642 × 80 in\u2069")
  edit(m.width, "60")
  edit(m.length, "34")
  expect(screen.getAllByRole("img")).toHaveLength(1)
})
