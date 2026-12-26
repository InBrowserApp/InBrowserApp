import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { chart, dimensions, lookup, precision } from "./core/wire"
import m from "./messages/en.json"

afterEach(cleanup)

test("matches published AWG dimensions and round-trips the whole chart", () => {
  expect(chart).toHaveLength(44)
  expect(chart[0]).toMatchObject({ awg: "4/0", mm: expect.closeTo(11.684, 8) })
  expect(chart[39]).toMatchObject({ awg: "36", inch: 0.005 })
  expect(chart[15]).toMatchObject({
    awg: "12",
    mm: expect.closeTo(2.053, 3),
    area: expect.closeTo(3.309, 3),
  })
  for (const row of chart)
    for (const key of dimensions) {
      expect(lookup(key, row[key].toPrecision(precision), "en")).toBe(row)
      expect(lookup(key, String(row[key]), "en")).toBe(row)
    }
})
test("uses the smallest absolute difference in the input unit", () => {
  expect(lookup("area", "2,5", "de")).toMatchObject({ awg: "13" })
  expect(lookup("mm", "2.5", "en")).toMatchObject({ awg: "10" })
  expect(lookup("inch", "0.005", "en")).toMatchObject({ awg: "36" })
  for (const raw of ["0", "-1", "1,000", "oops"])
    expect(lookup("mm", raw, "en")).toBe("invalid")
  for (const raw of ["0.01", "12"])
    expect(lookup("mm", raw, "en")).toBe("range")
})

test("changes units using the match and removes stale results on invalid input", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("12 AWG")
  change("AWG", "36")
  change(m.from, "inch")
  expect((screen.getByLabelText("in") as HTMLInputElement).value).toBe("0.005")
  change("in", "")
  screen.getByText(m.empty)
  change("in", "-1")
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  change("in", "2")
  screen.getByText(m.range)
  change(m.from, "area")
  change("mm²", "2.5")
  screen.getByText("13 AWG")
  change(m.from, "awg")
  screen.getByText("13 AWG")
  change(m.from, "mm")
  change("mm", "")
  change(m.from, "awg")
  screen.getByText("13 AWG")
})
