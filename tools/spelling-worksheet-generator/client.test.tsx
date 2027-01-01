import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { readWords } from "./core/words"
import m from "./messages/en.json"
const sheets = () => document.querySelectorAll(".spw-print .spw-sheet")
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
test("preserves words and reports original line numbers", () => {
  const long = "W".repeat(23)
  expect(
    readWords("  ice cream\n École\r\n\u200b\nÉcole ", true).words?.map(
      (w) => w.text
    )
  ).toEqual(["ice cream", "École", "École"])
  expect(readWords("dog\n\n" + long, true)).toEqual({ error: "long", line: 3 })
  expect(readWords(long, false).words).toHaveLength(1)
  expect(readWords("cat\n".repeat(100), true).words).toHaveLength(100)
  expect(readWords("cat\n".repeat(101), true).error).toBe("limit")
  expect(readWords(" ".repeat(5001), false).error).toBe("limit")
})
test("prints all pages, removes models for dictation, and recovers from invalid input", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(<Maker messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  const lines = () => container.querySelectorAll(".spw-body .spw-line")
  expect(lines()).toHaveLength(10)
  click(m.example)
  expect(lines()[0]?.textContent).toContain("rain")
  change(m.list, "red\n".repeat(20) + "blue")
  change(m.columns, "3")
  change(m.paper, "letter")
  expect(sheets()).toHaveLength(3)
  expect(lines()[0]?.children).toHaveLength(5)
  click(m.next)
  expect(lines()[0]?.textContent).toBe("11red")
  click(m.previous)
  change(m.rows, "20")
  click(m.next)
  expect(lines()).toHaveLength(1)
  expect(lines()[0]?.textContent).toBe("21blue")
  change(m.layout, "test")
  expect(sheets()).toHaveLength(2)
  expect(lines()[0]?.textContent).toBe("21")
  expect(document.querySelector(".spw-print")?.textContent).not.toMatch(
    /red|blue/
  )
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  change(m.layout, "practice")
  change(m.list, "W".repeat(40))
  expect(screen.getByRole("alert").textContent).toContain("1")
  expect(sheets()).toHaveLength(0)
  click(m.clear)
  expect(lines()).toHaveLength(20)
})

test("keeps the print view free of answers even when the list is invalid", () => {
  render(<Maker messages={m} />)
  fireEvent.change(screen.getByLabelText(m.layout), {
    target: { value: "test" },
  })
  fireEvent.change(screen.getByLabelText(m.list), {
    target: { value: "private\n".repeat(101) },
  })
  expect(document.querySelector(".spw-print")?.textContent).toBe(m.limit)
  expect(sheets()).toHaveLength(0)
})
