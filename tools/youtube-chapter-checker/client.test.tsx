import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import { check } from "./core/chapters"
import Checker from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const text = "0:00 Intro\n00:10 A\n0:20 B"
test("formats localized times and keeps titles and order through hour boundaries", () => {
  expect(
    check("- [０：００] — 冒頭\r\n\r\n(٥٩:٥٥) A-B\n1:00:05 B", "1:00:20", "+5")
      .output
  ).toBe("00:00 冒頭\n1:00:00 A-B\n1:00:10 B")
  expect(check("00:00 A\n00:20 B\n60:00 C", "", "−10").output).toBe(
    "00:00 A\n00:10 B\n59:50 C"
  )
  expect(check(text, "0:30", "").output).toBeTruthy()
  expect(check(text, "0:29", "").problems).toEqual([{ line: 3, kind: "last" }])
  expect(check(text, "0:30", "1").problems).toEqual([{ line: 3, kind: "last" }])
})
test("flags original line numbers and blocks invalid lists", () => {
  expect(check("00:00 A\u2028B", "", "").problems[0]?.kind).toBe("format")
  expect(
    check("0:01 A\n\n0:10 B\n0:10 C\n0:05 D\n00:70 E\n0:20 -\n[0:22", "", "")
      .problems
  ).toEqual([
    { line: 1, kind: "zero" },
    { line: 3, kind: "short" },
    { line: 4, kind: "order" },
    { line: 5, kind: "order" },
    { line: 6, kind: "format" },
    { line: 7, kind: "title" },
    { line: 8, kind: "format" },
  ])
  for (const duration of ["0:60", "1:2:03", "10000000000000000:01"])
    expect(check(text, duration, "").invalidDuration).toBe(true)
  for (const shift of ["1.2", "1e2", "9007199254740991", "9007199254740992"])
    expect(check(text, "", shift).invalidShift).toBe(true)
  expect(check("0:00 A\n0:10 B", "", "").output).toBe("")
})
test("selects the problem line and withdraws stale output when timing changes", () => {
  render(<Checker messages={m} language="en" />)
  const source = screen.getByLabelText(m.input) as HTMLTextAreaElement
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fireEvent.click(button(m.example))
  expect(screen.getByText(m.valid)).toBeTruthy()
  change(m.shift, "+5")
  fireEvent.click(screen.getByText("Line 4"))
  expect(source.value.slice(source.selectionStart, source.selectionEnd)).toBe(
    "00:50 Final shot"
  )
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  change(m.duration, "")
  expect(screen.getByText(m.unchecked)).toBeTruthy()
  change(m.duration, "bad")
  change(m.shift, "?")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  fireEvent.click(button(m.clear))
  expect(source.value).toBe("")
  change(m.input, "bad")
  fireEvent.click(screen.getByText("Line 1"))
  expect(source.selectionStart).toBe(0)
  expect(screen.getByText(m.count)).toBeTruthy()
})
test("accepts decimal digits and visible titles without rewriting title text", () => {
  expect(
    check("０：００ Intro\n०:१० 👩‍💻\n๐:๒๐ پایان", "०:३५", "＋๕").output
  ).toBe("00:00 Intro\n00:15 👩‍💻\n00:25 پایان")
  expect(
    check("00:00 Intro\n0:¹⁰ A\n0:20 \u200f\u200b", "", "").problems
  ).toEqual([
    { line: 2, kind: "format" },
    { line: 3, kind: "title" },
  ])
})
