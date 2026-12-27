import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Converter from "./client"
import { convert } from "./core/convert"
import { encode, decode, recover, lengths } from "./core/olc"
import m from "./messages/en.json"

test("encodes decimal degrees including decimal commas and decodes padded codes", () => {
  const result = convert("47,0000625; 8,0000625", 10, "")
  expect(result).toMatchObject({
    code: "8FVC2222+22",
    center: "47.0000625, 8.0000625",
    southwest: "47, 8",
    northeast: "47.000125, 8.000125",
  })
  expect(convert(" 8fvc2222+22 ", undefined, "")).toEqual(result)
  expect(convert("7FG49Q00+", undefined, "")).toMatchObject({
    center: "20.375, 2.775",
  })
  expect(encode(1, 1, 11)).toBe("6FH32222+222")
})
test("round-trips cells along grid boundaries at every supported precision", () => {
  for (const length of lengths)
    for (const [lat, lon] of [
      [90, 180],
      [-90, -180],
      [0, 0],
      [1, 1],
      [-23.5, 179.99999],
    ] as const) {
      const code = encode(lat, lon, length)
      const cell = decode(code)
      expect(encode(cell.lat, cell.lon, length)).toBe(code)
      expect(cell.north).toBeLessThanOrEqual(90)
      expect(cell.south).toBeGreaterThanOrEqual(-90)
    }
  expect(encode(90, 1, 10)).toBe("CFX3X2X2+X2")
})
test("keeps the southwest corner in the same cell when copied at maximum precision", () => {
  const code = "6CGW2X2X+2X55555"
  const result = convert(code, undefined, "")
  if (!result || typeof result === "string") throw Error("Missing coordinates")
  expect(convert(result.southwest, 15, "")).toMatchObject({ code })
  expect(decode(encode(11.549999999999999, 0, 6)).north).toBe(11.55)
})
test("restores the closest prefix across boundaries, including the antimeridian", () => {
  expect(recover("2GGG+GG", 46.976, 8.526)).toBe("8FVC2GGG+GG")
  expect(recover("2222+22", 89.6, 0)).toBe("CFX22222+22")
  expect(recover("2222+22", 0, 180)).toBe("62G22222+22")
  const code = encode(0, -179.9999, 10)
  expect(recover(code.slice(4), 0, 179.9999)).toBe(code)
  const other = encode(0, 179.9999, 10)
  expect(recover(other.slice(4), 0, -179.9999)).toBe(other)
  expect(recover("+2VX", 51.3701125, -1.217765625)).toBe("9C3W9QCJ+2VX")
})
test("rejects bad coordinates, impossible prefixes, misplaced padding and malformed codes", () => {
  expect(convert("", 10, "")).toBeNull()
  expect(convert("91,10", 10, "")).toBe("invalidPoint")
  for (const v of [
    "G+",
    "849VGJQF+VX7QR3JU",
    "+",
    "8FWC2345+G",
    "WC2300+",
    "84900000+",
    "8FWC2300+G6",
    "8FWC2_45+G6",
    "XFVC2222+22",
    "8XVC2222+22",
    "22222222+22+",
  ]) {
    expect(convert(v, undefined, "")).toBe("invalidCode")
  }
})
test("only shows a recovered location with a valid reference point", () => {
  render(<Converter lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("8FVC2222+22")
  fireEvent.click(screen.getByText(m.decode))
  const field = screen.getByLabelText(m.code)
  fireEvent.change(field, { target: { value: "2222+22" } })
  expect(screen.queryByText("8FVC2222+22")).toBeNull()
  const ref = screen.getByLabelText(m.reference)
  fireEvent.change(ref, { target: { value: "47,181" } })
  screen.getByText(m.invalidPoint)
  fireEvent.change(ref, { target: { value: "47,8" } })
  screen.getByText("8FVC2222+22")
  fireEvent.change(field, { target: { value: "" } })
  fireEvent.change(field, { target: { value: "２２２２＋２２" } })
  expect(screen.getByLabelText(m.reference)).toHaveProperty("value", "")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByLabelText(m.reference)).toBeNull()
})
