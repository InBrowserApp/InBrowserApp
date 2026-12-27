import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { readTags } from "./core/tags"
import m from "./messages/en.json"
const sheets = () => document.querySelectorAll(".nt-print .nt-sheet")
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

test("preserves order, duplicates, commas, empty organizations and escaped spreadsheet quotes", () => {
  const { tags } = readTags(
    'Jones, Jess\tOak\tHost\r\n\nJones, Jess | Oak | Host\n"Ann ""Annie"" Smith"||Guest\rPat\t"\u200b"',
    ""
  )
  expect(tags?.map((t) => [t.name, t.organization, t.role])).toEqual([
    ["Jones, Jess", "Oak", "Host"],
    ["Jones, Jess", "Oak", "Host"],
    ['Ann "Annie" Smith', "", "Guest"],
    ["Pat", "", ""],
  ])
})
test("reports original line numbers and never prints a partial list", () => {
  for (const row of [
    "\tOak",
    "Pat|a|b|c",
    'Pat\t"A\nB"',
    'Sam||"Unclosed',
    "\u200b|A",
  ]) {
    expect(readTags("Lee\n\n" + row, "")).toEqual({ error: "invalid", line: 3 })
  }
  const long = "W".repeat(50)
  for (const row of [long, "A|" + long, "A||" + long]) {
    expect(readTags(row, "")).toEqual({ error: "long", line: 1 })
  }
  expect(readTags("A", long).error).toBe("eventLong")
  expect(readTags("Z".repeat(30), "").tags?.[0]?.nameSize).toBeCloseTo(82 / 15)
  expect(readTags("Lee\n".repeat(240), "").tags).toHaveLength(240)
  expect(readTags("Lee\n".repeat(241), "").error).toBe("limit")
  expect(readTags(" ".repeat(50001), "").error).toBe("limit")
})
test("prints all sheets separately from the current preview and allows blank inserts", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(<Maker messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const preview = () => container.querySelector(".nt-sheet")!
  expect(sheets()[0]?.children).toHaveLength(8)
  change(m.event, "Open\t\tDay")
  click(m.example)
  expect(preview().textContent).toContain("Maya Chen")
  change(m.list, "Pat\n".repeat(6) + "Alex")
  change(m.paper, "letter")
  change(m.blanks, "2")
  expect(sheets()).toHaveLength(2)
  click(m.next)
  expect(preview().children).toHaveLength(3)
  expect(preview().textContent).toBe("Open DayAlexOpen DayOpen Day")
  click(m.previous)
  expect(preview().children).toHaveLength(6)
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  change(m.list, "|Guest")
  expect(screen.getByRole("alert").textContent).toContain("1")
  expect(sheets()).toHaveLength(0)
  click(m.clear)
  expect(sheets()[0]?.children).toHaveLength(6)
  change(m.event, "W".repeat(60))
  expect(screen.getByRole("alert").textContent).toBe(m.eventLong)
})

test.each(["clear", "delete"])(
  "resets pagination and blank tags after %s",
  (method) => {
    render(<Maker messages={m} />)
    const list = screen.getByLabelText(m.list)
    const paste = () =>
      fireEvent.change(list, { target: { value: "Lee\n".repeat(9) } })
    paste()
    fireEvent.change(screen.getByLabelText(m.blanks), {
      target: { value: "3" },
    })
    fireEvent.click(screen.getByRole("button", { name: m.next }))
    if (method === "clear")
      fireEvent.click(screen.getByRole("button", { name: m.clear }))
    else fireEvent.change(list, { target: { value: "" } })
    paste()
    expect(screen.getByLabelText(m.blanks)).toHaveProperty("value", "0")
    expect(screen.getByRole("button", { name: m.previous })).toHaveProperty(
      "disabled",
      true
    )
  }
)
