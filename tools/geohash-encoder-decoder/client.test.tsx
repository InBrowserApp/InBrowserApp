import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Converter from "./client"
import { convert, distance } from "./geohash"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("decodes the reference cell, including its bounds and dimensions", () => {
  const cell = convert("  EZs42 ")
  expect(cell).toEqual(convert("42.6, -5.6", 5))
  expect(cell).toEqual(convert("42,6; -5,6", 5))
  expect(cell).toMatchObject({
    code: "ezs42",
    center: "42.60498046875, -5.60302734375",
    southwest: "42.5830078125, -5.625",
    northeast: "42.626953125, -5.5810546875",
    width: expect.closeTo(3596.65, 2),
    height: expect.closeTo(4886.5, 2),
  })
  expect(distance(1500, "de")).toBe("1,5 km")
  expect(distance(0.01864, "en")).toBe("0.01864 m")
})
test("resolves midlines and world limits and round trips every precision", () => {
  expect(convert("0,0", 6)).toMatchObject({ code: "s00000" })
  expect(convert("h00000000")).toMatchObject({
    center: "-89.99997854232788, 0.000021457672119140625",
  })
  expect(convert("90, 180", 1)).toMatchObject({ code: "z" })
  expect(convert("-90, -180", 1)).toMatchObject({ code: "0" })
  for (const hash of [
    "u4pruydqqvj8",
    "000000000000",
    "zzzzzzzzzzzz",
    "s00000000000",
  ]) {
    for (let n = 1; n <= 12; n++) {
      const cell = convert(hash.slice(0, n))
      if (!cell || typeof cell === "string") throw Error(hash)
      expect(convert(cell.center, n)).toEqual(cell)
    }
  }
})
test("rejects invalid input instead of decoding a prefix", () => {
  for (const hash of ["A", "xI", "LL", "o", "12 3", "1234567890123", "!", "K"])
    expect(convert(hash)).toBe("invalidCode")
  for (const input of ["90.1,0", "0,181", "x", "1,2,3"])
    expect(convert(input, 6)).toBe("invalidPoint")
  expect(convert(" ")).toBeNull()
})
test("normalizes coordinates, changes precision, switches modes and copies center", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Converter messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  click(m.example)
  screen.getByText("ezs42")
  edit("٤٢٫٦، −٥٫٦")
  screen.getByText("ezs42")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "3" } })
  screen.getByText("ezs")
  click(m.clear)
  click(m.example)
  screen.getByText("ezs")
  edit("91,0")
  screen.getByText(m.invalidPoint)
  expect(screen.queryByText("ezs")).toBeNull()
  click(m.decode)
  edit("a")
  screen.getByText(m.invalidCode)
  screen.getByText(m.alphabet)
  click(m.clear)
  click(m.example)
  click(m.copy + " · " + m.center)
  expect(write).toHaveBeenCalledWith("42.60498046875, -5.60302734375")
  await screen.findByRole("button", {
    name: m.copied + ": " + m.copy + " · " + m.center,
  })
})
