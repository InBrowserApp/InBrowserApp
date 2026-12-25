import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { convert } from "./core/dates"
import ExcelDateConverter from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("Microsoft's July 2011 examples and fractional days work in both systems", () => {
  for (const [system, serial] of [
    [1900, 40729],
    [1904, 39267],
  ] as const) {
    expect(
      convert(serial + ".5\r\n \r2011-07-05T06:00:00\n", system, "en")
    ).toEqual({ text: "2011-07-05 12:00:00\n\n" + serial + ".25\n", count: 2 })
  }
  expect(convert("40729.5", 1900, "de").text).toBe("2011-07-05 12:00:00")
  expect(convert("40729,5\n2011-07-05 06:00", 1900, "de").text).toBe(
    "2011-07-05 12:00:00\n40729,25"
  )
  expect(convert("٤٠٧٢٩٫٥", 1900, "ar").text).toBe("2011-07-05 12:00:00")
})

test("skips the fictional day without shifting valid dates", () => {
  expect(convert("1\n59\n61\n1900-02-28\n1900-03-01", 1900, "en").text).toBe(
    "1900-01-01\n1900-02-28\n1900-03-01\n59\n61"
  )
  expect(convert("0\n59\n60\n1904-01-01", 1904, "en").text).toBe(
    "1904-01-01\n1904-02-29\n1904-03-01\n0"
  )
  for (const day of ["60", "60.9", "60.99999999"])
    expect(convert("59\n\n" + day, 1900, "en")).toEqual({
      error: "leap",
      line: 3,
    })
  expect(convert("59.99999999", 1900, "en").text).toBe("1900-03-01")
})

test("rejects impossible dates and out of range serials", () => {
  for (const invalid of [
    "1900-02-29",
    "2023-02-29",
    "2024-13-01",
    "2024-03-10 24:00",
    "1/2/03",
    "1e3",
    "40,729",
    "2024-01-01T00:00Z",
  ])
    expect(convert(invalid, 1900, "en").error).toBe("invalid")
  for (const invalid of ["0", "-1", "1899-12-31", "2958466", "2958465.9999999"])
    expect(convert(invalid, 1900, "en").error).toBe("range")
  expect(convert("1903-12-31", 1904, "en").error).toBe("range")
})

test("round trips seconds and Gregorian dates without a local timezone", () => {
  const source = "2000-02-29\n2024-03-10 02:30:01\n9999-12-31 23:59:59"
  const serials = convert(source, 1900, "en").text!
  expect(convert(serials, 1900, "en").text).toBe(source)
  expect(convert("25569.00001", 1900, "en").text).toBe("1970-01-01 00:00:01")
})

test("rounds exact half seconds up without rounding adjacent inputs early", () => {
  expect(
    convert(
      "40729.000156249999999999\n40729.00015625\n40729.03203125",
      1900,
      "en"
    ).text
  ).toBe("2011-07-05 00:00:13\n2011-07-05 00:00:14\n2011-07-05 00:46:08")
  expect(convert("-0.5", 1904, "en").error).toBe("range")
})

test("preserves blank rows within a bounded column", () => {
  expect(convert(" \n", 1900, "en").text).toBe("")
  expect(convert("1\n".repeat(10000), 1900, "en").count).toBe(10000)
  for (const text of [
    "1\n".repeat(10001),
    "1\n".repeat(10000) + "1",
    "1".repeat(250001),
  ])
    expect(convert(text, 1900, "en").error).toBe("large")
})

test("changes systems without losing input or copying a partial result", () => {
  render(<ExcelDateConverter lang="en" messages={m} />)
  const input = screen.getByLabelText(m.source) as HTMLTextAreaElement
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toBe("2011-07-05\n2011-07-05 12:00:00\n40729.25")
  fireEvent.change(input, { target: { value: "1\n60" } })
  expect(screen.getByRole("alert").textContent).toContain(m.leap)
  expect(output.value).toBe("")
  fireEvent.click(screen.getByText("1904"))
  expect(output.value).toBe("1904-01-02\n1904-03-01")
  fireEvent.click(screen.getByText(m.clear))
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
})
