import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
import { convertList, formatList, separators } from "./core/list"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("line input preserves order, leading zeros, duplicates and literal quotes", () => {
  expect(
    convertList(
      ' 0012 \r\nLee, Sam\r\n\rSize "M"\n0012\n',
      "lines",
      "comma",
      true,
      true
    )
  ).toEqual({ text: '0012,"Lee, Sam","Size ""M""",0012', count: 4 })
  expect(convertList("", "lines", "comma", true, true)).toEqual({
    text: "",
    count: 0,
  })
})

test("round trips literal items through every supported delimiter without cleanup", () => {
  const items = [
    "0012",
    "نص",
    " x ",
    "",
    "a,b",
    "c;d",
    "e|f",
    "g\th",
    'Size "M"',
    "日本語",
    "",
  ]
  for (const from of separators) {
    for (const to of separators) {
      expect(
        convertList(formatList(items, from), from, to, false, false)
      ).toEqual({ text: formatList(items, to), count: items.length })
    }
  }
  expect(convertList(" ", "lines", "comma", true, false)).toEqual({
    text: '""',
    count: 1,
  })
  expect(convertList("A,,C", "comma", "lines", true, false).text).toBe("A\n\nC")
})
test("handles spaces before quoted names without changing embedded quotes", () => {
  expect(
    convertList(
      '  "Lee, Sam", Robin, "Size ""M""", "x, ""y"""\r\n  "A, B"',
      "comma",
      "lines",
      true,
      true
    )
  ).toEqual({ text: 'Lee, Sam\nRobin\nSize "M"\nx, "y"\nA, B', count: 5 })
  expect(convertList('a,"b\nc"', "comma", "lines", true, true).error).toBe(
    "multiline"
  )
  expect(convertList('a,"b\nc"', "comma", "pipe", true, true).text).toBe(
    'a|"b\nc"'
  )
  expect(convertList('a,"b', "comma", "lines", true, true).error).toBe("quotes")
})
test("copies live results and swaps only the separators, preserving the source", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const source = screen.getByLabelText(m.source)
  const result = screen.getByLabelText(m.result)
  const change = (value: string) =>
    fireEvent.change(source, { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(source)
  fireEvent.click(screen.getByText(m.clear))
  expect(source).toHaveProperty("value", "")
  change(" 0012\n\n0085")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith("0012,0085")
  fireEvent.click(screen.getByText(m.skip))
  fireEvent.click(screen.getByText(m.trim))
  expect(result).toHaveProperty("value", '" 0012",,0085')
  fireEvent.click(screen.getByRole("button", { name: m.swap }))
  expect(source).toHaveProperty("value", " 0012\n\n0085")
  change('a,"broken')
  expect(screen.getByRole("alert").textContent).toBe(m.quotes)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  const [from, to] = screen.getAllByRole("combobox")
  fireEvent.change(from!, { target: { value: "pipe" } })
  fireEvent.change(to!, { target: { value: "semicolon" } })
  change("a|b|c")
  expect(result).toHaveProperty("value", "a;b;c")
})

test("trimming changes whitespace only, never item boundaries", () => {
  const names = 'A, "Lee, Sam"  ,B,\t"Ali, Kai" '
  expect(convertList(names, "comma", "lines", true, true)).toEqual({
    text: "A\nLee, Sam\nB\nAli, Kai",
    count: 4,
  })
  expect(convertList(names, "comma", "lines", false, true)).toEqual({
    text: "A\n Lee, Sam  \nB\n\tAli, Kai ",
    count: 4,
  })
  expect(
    convertList('A\t"Lee\tSam"\tB', "tab", "lines", false, false).text
  ).toBe("A\nLee\tSam\nB")
  for (const bad of [
    'X"Y',
    '"X"Y',
    '5" monitor, "Lee, Sam",B',
    '"X',
    '"X" "Y"',
  ])
    expect(convertList(bad, "comma", "lines", false, true).error).toBe("quotes")
})
