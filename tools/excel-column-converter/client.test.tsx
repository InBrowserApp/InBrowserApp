import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { convert } from "./core/columns"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("maps mixed references without sorting or deduplicating", () => {
  expect(convert("A, z aa\t$AA$12; 52\r\nBC$7 $xfd1048576")).toEqual({
    count: 7,
    letters: "A\nZ\nAA\nAA\nAZ\nBC\nXFD",
    numbers: "1\n26\n27\n27\n52\n55\n16384",
    indexes: "0\n25\n26\n26\n51\n54\n16383",
  })
  expect(convert("ＢＣ７，٢٧؛۲۷、२७ ๒๗").letters).toBe("BC\nAA\nAA\nAA\nAA")
  expect(convert(" \n,;").count).toBe(0)
  expect(convert("A\n\nC\t\tD").numbers).toBe("1\n3\n4")
})
test("round trips every worksheet column including the Z and ZZ transitions", () => {
  const input = Array.from({ length: 16384 }, (_, i) => i + 1).join("\n")
  const labels = convert(input).letters!
  expect(labels.split("\n").slice(700, 703)).toEqual(["ZY", "ZZ", "AAA"])
  expect(convert(labels).numbers).toBe(input)
})
test("rejects invalid entries and excessive lists as a whole", () => {
  for (const token of [
    "0",
    "-1",
    "1.5",
    "XFE",
    "16385",
    "A0",
    "A1048577",
    "A1:B2",
    "$12",
    "A$",
    "Sheet!A1",
  ]) {
    expect(convert("B B " + token + " C")).toEqual({
      error: "invalid",
      position: 3,
      token,
    })
  }
  expect(convert(" A".repeat(16385)).error).toBe("large")
  expect(convert("A".repeat(262145)).error).toBe("large")
})
test("removes stale outputs on invalid input and restores focus on clear", () => {
  render(<Calculator lang="en" messages={m} />)
  const input = screen.getByRole("textbox")
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const copy = m.copy + " · " + m.indexes
  expect(screen.getByRole("button", { name: copy })).toBeTruthy()
  fireEvent.change(input, { target: { value: "XFE" } })
  expect(screen.getByRole("alert").textContent).toContain("XFE")
  expect(screen.queryByRole("button", { name: copy })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(document.activeElement).toBe(input)
  expect(input).toHaveProperty("value", "")
})
