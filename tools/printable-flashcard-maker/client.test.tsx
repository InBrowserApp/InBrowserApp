import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { parseCards } from "./core/cards"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const button = (name: string) => screen.getByRole("button", { name })
const edit = (value: string) =>
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
const pages = () =>
  Array.from(document.querySelectorAll(".study-print .study-page"))
const deck = Array.from(
  { length: 9 },
  (_, i) => "Q" + (i + 1) + "|A" + (i + 1)
).join("\n")

test("uses tabs first, preserves duplicate pairs and accepts study decks", () => {
  expect(parseCards("  a|b\tc\r\n\n 水 | water | eau \ra|b\tc").cards).toEqual([
    { front: "a|b", back: "c" },
    { front: "水", back: "water | eau" },
    { front: "a|b", back: "c" },
  ])
  for (const line of [
    "no pair",
    "|answer",
    "question|",
    "a\tb\tc",
    "a|\u200b",
    "a\t  \tb",
  ])
    expect(parseCards("A | B\n\n" + line)).toEqual({
      error: "invalid",
      line: 3,
    })
})
test("enforces limits without printing partial decks", () => {
  expect(parseCards("😀".repeat(100) + "|ok").cards).toHaveLength(1)
  for (const value of ["A".repeat(101) + "|B", "A|" + "B".repeat(101)])
    expect(parseCards(value)).toEqual({ error: "long", line: 1 })
  expect(parseCards("A|B\n".repeat(200)).cards).toHaveLength(200)
  expect(parseCards("A|B\n".repeat(201)).error).toBe("limit")
  expect(parseCards(" ".repeat(50001)).error).toBe("limit")
})
test("matches each answer to its long-edge duplex slot, including a partial sheet", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Maker messages={m} />)
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(pages()).toHaveLength(0)
  fireEvent.click(button(m.example))
  expect(pages()).toHaveLength(2)
  edit(deck)
  expect(pages()).toHaveLength(4)
  const slots = pages().map((p) => Array.from(p.children, (c) => c.textContent))
  expect(slots[0]).toEqual(["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8"])
  expect(slots[1]).toEqual(["A2", "A1", "A4", "A3", "A6", "A5", "A8", "A7"])
  expect(slots[2]).toEqual(["Q9", "", "", "", "", "", "", ""])
  expect(slots[3]).toEqual(["", "A9", "", "", "", "", "", ""])
  fireEvent.click(button(m.next))
  fireEvent.click(button(m.back))
  screen.getByText(m.mirror)
  expect(screen.getByRole("group", { name: m.preview }).textContent).toContain(
    "A9"
  )
  fireEvent.click(button(m.previous))
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "letter" },
  })
  expect(
    document.querySelector(".study-print")?.getAttribute("data-paper")
  ).toBe("letter")
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
  edit(deck + "\ninvalid")
  expect(screen.getByRole("alert").textContent).toContain("10")
  expect(pages()).toHaveLength(0)
  expect(button(m.print)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  screen.getByText(m.sampleLabel)
})
test("previews mixed direction and long content as plain text", () => {
  render(<Maker messages={m} />)
  edit("a".repeat(22) + "|<script>\n" + "水".repeat(67) + "|" + "ב".repeat(90))
  expect(pages()[1]?.querySelector("script")).toBeNull()
  expect(pages()[1]?.textContent).toContain("<script>")
  expect(pages()[0]?.querySelector("bdi")?.dir).toBe("auto")
})
test("keeps edits visible on the selected back and clamps to shorter decks", () => {
  render(<Maker messages={m} />)
  const preview = screen.getByRole("group", { name: m.preview })
  edit(deck)
  fireEvent.click(button(m.next))
  fireEvent.click(button(m.back))
  edit(deck.replace("A9", "one   two"))
  expect(preview.textContent).toContain("one   two")
  edit("only|answer")
  expect(preview.textContent).toContain("answer")
  edit("")
  expect(button(m.front).getAttribute("aria-pressed")).toBe("true")
})
