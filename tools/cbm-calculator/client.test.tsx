import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { blank, calculate, format, paste, type Row } from "./core/volume"
import m from "./messages/en.json"
afterEach(cleanup)
const box: Row = {
  unit: "cm",
  length: "50",
  width: "40",
  height: "30",
  quantity: "10",
}

test("adds mixed carton and pallet groups, converting after summing", () => {
  const { groups, total } = calculate(
    [
      box,
      {
        unit: "mm",
        length: "1200",
        width: "800",
        height: "1000",
        quantity: "2",
      },
    ],
    "en"
  )
  expect(groups.map((g) => g.volume!.toString())).toEqual(["0.6", "1.92"])
  expect(total?.count).toBe("12")
  expect(total?.volume.toString()).toBe("2.52")
  expect(format(total!.feet, "en")).toBe("≈ 88.9929601")
})
test("keeps exact feet, inches and localized fractions", () => {
  const cube: Row = {
    unit: "ft",
    length: "1",
    width: "1",
    height: "1",
    quantity: "1",
  }
  const inches: Row = {
    ...cube,
    unit: "in",
    length: "12",
    width: "12",
    height: "12",
  }
  const { total } = calculate([inches, cube], "en")
  expect(total?.feet.toString()).toBe("2")
  expect(total?.volume.toString()).toBe("0.056633693184")
  const metric = calculate([{ ...cube, unit: "m", width: "0,8" }], "de")
  expect(format(metric.total!.volume, "de")).toBe("0,8")
  const tiny = calculate([{ ...cube, unit: "mm" }], "en")
  expect(format(tiny.total!.volume, "en")).toBe("1E-9")
})
test("does not report a partial total for unfinished or invalid groups", () => {
  expect(calculate([box, blank], "en").total).toBeUndefined()
  const bad = { ...box, length: "0", width: "-2", height: "a", quantity: "1.5" }
  expect(calculate([bad], "en").groups[0]?.errors).toEqual([
    "length",
    "width",
    "height",
    "quantity",
  ])
})
test("rejects invalid or oversized spreadsheet blocks as a whole", () => {
  for (const line of ["5\t6\t7", "5\t\t7\t8", "5\t6\t7\t0", "5\t6\t7\t2.5"]) {
    expect(paste("50\t40\t30\t10\n" + line, "cm", 2, "en")).toBe("pasteError")
  }
  expect(paste("1\t1\t1\t1\n".repeat(3), "cm", 2, "en")).toBe("limit")
  expect(paste(" 50\t\u206640\u2069\t30\t10\r\n", "cm", 1, "en")).toEqual([box])
})
test("replaces one row on paste and preserves all groups after failed edits", () => {
  render(<Client messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getAllByLabelText(name)[0]!, { target: { value } })
  const put = (name: string, value: string) =>
    fireEvent.paste(screen.getAllByLabelText(name)[0]!, {
      clipboardData: { getData: () => value },
    })
  click(m.example)
  expect(screen.getByText("2.52 m³")).toBeTruthy()
  put(m.length, "1\t2\t3\t1\n1\t2\t3\t2")
  expect(screen.getAllByLabelText(m.quantity)).toHaveLength(3)
  put(m.width, "2\t2\t2\t2")
  expect(screen.getByText(m.pasteError)).toBeTruthy()
  expect(screen.getByText("1.920018 m³")).toBeTruthy()
  click("Remove row 2")
  edit(m.unit, "ft")
  edit(m.width, "12345678901234567")
  expect(screen.getByText(m.tooLong)).toBeTruthy()
  expect(paste("1\t1\t1\t12345678901234567", "cm", 1, "en")).toBe("tooLong")
  edit(m.width, "0")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  put(m.width, "2")
  click(m.clear)
  click(m.add)
  expect(screen.getByText(m.incomplete)).toBeTruthy()
})
