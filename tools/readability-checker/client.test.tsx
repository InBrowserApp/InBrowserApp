import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Tool from "./client"
import { analyze } from "./core/readability"
import m from "./messages/en.json"

afterEach(cleanup)
const passage = "The children are reading. We can go outside to play."
it("applies both Flesch formulas without clamping the scale", () => {
  const result = analyze(passage)!
  expect(result).toMatchObject({
    words: 10,
    sentences: 2,
    syllables: 13,
    long: [],
  })
  expect(result.ease).toBeCloseTo(91.78, 10)
  expect(result.grade).toBeCloseTo(1.7, 10)
  expect(analyze("Go!")!.grade).toBeLessThan(0)
  expect(analyze("Go!")!.ease).toBeGreaterThan(100)
})
it("bounds spelling work for long unbroken strings", () => {
  expect(analyze("x".repeat(50000))!.syllables).toBe(1)
  expect(analyze("bai".repeat(1000))!.syllables).toBe(1000)
})
it("shortens long previews without shortening the editor selection", () => {
  render(<Tool lang="en" messages={m} />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  const value = "One " + "word ".repeat(100) + "end."
  fireEvent.change(editor, { target: { value } })
  const choice = screen.getByRole("button", { name: /One word/ })
  expect(choice.textContent!.length).toBeLessThan(200)
  fireEvent.click(choice)
  expect(editor.value.slice(editor.selectionStart, editor.selectionEnd)).toBe(
    value
  )
})
it("counts contractions as one word and ignores standalone numbers and punctuation", () => {
  expect(analyze("123.\nCan't stop. It's high-tech!")).toMatchObject({
    words: 5,
    sentences: 2,
  })
  expect(analyze("123 ... 中文")).toBeNull()
})
it("retains source offsets and shows only the three longest sentences above 20 words", () => {
  const lines = [22, 20, 21, 27, 25, 28].map(
    (n) => "Read " + "this ".repeat(n - 2) + "one."
  )
  const text = "🌞 Cafe\u0301.\n  " + lines.join("   ")
  const result = analyze(text)!
  expect(result.long.map((l) => l.count)).toEqual([28, 27, 25])
  for (const line of result.long)
    expect(text.slice(line.start, line.start + line.text.length)).toBe(
      line.text
    )
  expect(analyze(lines[1]!)!.long).toEqual([])
})
it("selects an example sentence for editing and refreshes scores and feedback", () => {
  render(<Tool lang="en" messages={m} />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  screen.getByText(m.empty)
  const copy = screen.getByText(m.copy).closest("button")!
  expect(copy.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(false)
  fireEvent.click(screen.getByRole("button", { name: /If you have books/ }))
  expect(
    editor.value.slice(editor.selectionStart, editor.selectionEnd)
  ).toMatch(/^If you have books.*Monday\.$/)
  expect(document.activeElement).toBe(editor)
  fireEvent.change(editor, { target: { value: passage } })
  screen.getByText("91.8")
  screen.getByText("1.7")
  screen.getByText(m.short)
  expect(screen.queryByText(m.review)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(editor.value).toBe("")
})
it("keeps invalid or oversized drafts editable without leaving stale scores", () => {
  render(<Tool lang="en" messages={m} />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  for (const [value, error] of [
    ["123", m.invalid],
    ["a".repeat(50001), m.limit],
  ] as const) {
    fireEvent.change(editor, { target: { value } })
    expect(editor.value).toBe(value)
    expect(screen.getByRole("alert").textContent).toBe(error)
    expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  }
})
it("explains missing sentence segmentation support", () => {
  vi.stubGlobal("Intl", {
    ...Intl,
    NumberFormat: Intl.NumberFormat,
    Segmenter: undefined,
  })
  try {
    render(<Tool lang="en" messages={m} />)
    screen.getByText(m.unsupported)
  } finally {
    vi.unstubAllGlobals()
  }
})
