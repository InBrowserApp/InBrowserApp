import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { expect, it, afterEach, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/wall"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("adds both surface films once and inverts the unrounded resistance", () => {
  const layers = example("en")
  const output = calculate(layers, "en")
  expect(output.rows.map((r) => r.r)).toEqual(["2.5", "0.2"])
  expect(output.result).toEqual({ total: "2.87", u: "0.348432" })
  expect(calculate(layers.reverse(), "en")).toEqual({
    ...output,
    rows: output.rows.reverse(),
  })
  expect(calculate(example("de"), "de").result?.u).toBe("0,348432")
  layers[0]!.conductivity = "0"
  expect(calculate(layers, "en").rows[0]?.conductivity).toBe(true)
})
it("never silently drops a blank or invalid layer, and copies the corrected result", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator messages={m} lang="en" />)
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getAllByRole("textbox")[4])
  )
  expect(screen.queryByText("0.348432")).toBeNull()
  edit(4, "-25")
  screen.getByText(m.positive)
  edit(4, "50")
  edit(5, "0.04")
  screen.getByText("0.242718")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain("4.12 m²·K/W")
  click("Remove layer 3")
  screen.getByText("0.348432")
  click("Remove layer 1")
  screen.getByText("2.7027")
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("0.348432")
})

it("keeps units and numeric values together in right-to-left clipboard text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator messages={m} lang="he" />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain(
    "\u2066100 mm · λ 0.04 W/(m·K) · R 2.5 m²·K/W\u2069"
  )
})
