import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { readCards } from "./core/place"
import m from "./messages/en.json"

const edit = (value: string) =>
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
const button = (name: string) => screen.getByRole("button", { name })
const sheets = () => document.querySelectorAll(".place-sheet")
beforeEach(() => {
  const context = {
    measureText: (value: string) => ({ width: value.length * 50 }),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as CanvasRenderingContext2D
  )
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("preserves duplicates, blank details and commas in two spreadsheet columns", () => {
  const result = readCards(
    " Jones, Jess\t  Oak \r\n\nJones, Jess | Oak\r\nDaria\t",
    "classic"
  )
  expect(result.cards?.map(({ name, detail }) => [name, detail])).toEqual([
    ["Jones, Jess", "Oak"],
    ["Jones, Jess", "Oak"],
    ["Daria", ""],
  ])
  expect(readCards("A\n\n\tTable 5", "plain")).toEqual({
    error: "invalid",
    line: 3,
  })
  expect(readCards("A|B|C", "classic").error).toBe("invalid")
  expect(readCards("\u200b|B", "classic").error).toBe("invalid")
})
test("rejects multiline cells and decodes escaped double quotes", () => {
  expect(readCards('Ada\nAlex\t"Table 4\nVegetarian"', "plain")).toEqual({
    error: "invalid",
    line: 2,
  })
  expect(
    readCards('"Ann ""Annie"" Smith"\t\u200b', "classic").cards?.[0]
  ).toMatchObject({ name: 'Ann "Annie" Smith', detail: "" })
  expect(readCards('Lee | "\u200b"', "plain").cards?.[0]?.detail).toBe("")
})
test("fits long lines and rejects a whole invalid batch", () => {
  expect(readCards("A".repeat(30), "plain").cards?.[0]?.nameSize).toBeCloseTo(
    82 / 15
  )
  expect(readCards("A\n" + "B".repeat(37), "classic")).toEqual({
    error: "long",
    line: 2,
  })
  expect(readCards("A|" + "B".repeat(44), "classic").error).toBe("long")
  expect(readCards("Alex\n".repeat(180), "botanical").cards).toHaveLength(180)
  expect(readCards("Alex\n".repeat(181), "classic").error).toBe("limit")
  expect(readCards(" ".repeat(50001), "classic").error).toBe("limit")
})
test("isolates the preview and keeps both faces and the last sheet in order", () => {
  vi.stubGlobal("print", vi.fn())
  render(<Maker messages={m} />)
  expect(sheets()).toHaveLength(0)
  expect(button(m.print)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  fireEvent.click(button(m.next))
  expect(screen.getByRole("group", { name: m.preview }).textContent).toBe(
    "Alex ChenTable 4"
  )
  edit(m.sample.replace("Alex Chen", "Alex Tan"))
  expect(screen.getByRole("group", { name: m.preview }).textContent).toBe(
    "Alex TanTable 4"
  )
  fireEvent.click(button(m.previous))
  edit("A\nB\nC\nD\nE\nF\nG | Seven")
  expect(sheets()).toHaveLength(2)
  expect(sheets()[0]?.textContent).toBe("AABBCCDDEEFF")
  expect(sheets()[1]?.textContent).toBe("GSevenGSeven")
  fireEvent.change(screen.getByLabelText(m.design), {
    target: { value: "botanical" },
  })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "letter" },
  })
  expect(
    document.querySelectorAll('.place-print[data-paper="letter"] svg')
  ).toHaveLength(14)
  fireEvent.click(button(m.print))
  expect(window.print).toHaveBeenCalledOnce()
  edit("A\n| B")
  expect(screen.getByRole("alert").textContent).toContain("2")
  expect(sheets()).toHaveLength(0)
  expect(button(m.print)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(sheets()).toHaveLength(0)
})
