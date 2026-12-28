import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { calculate, sample } from "./core/tile"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("uses the projected midpoint and WGS84 bounds", () => {
  const tokyo = calculate(sample.point, 18)
  expect(tokyo).toEqual(calculate("/18/232798/103246.png"))
  expect(tokyo).toMatchObject({
    xyz: sample.tile,
    tms: "18/232798/158897",
    quadkey: "133002112303013330",
    bounds:
      "139.69940185546875, 35.65841206428203, 139.70077514648438, 35.65952786487721",
  })
  expect(calculate("0/0/0")).toEqual({
    xyz: "0/0/0",
    tms: "0/0/0",
    center: "0, 0",
    bounds: "-180, -85.05112877980659, 180, 85.05112877980659",
    quadkey: "",
    clipped: false,
  })
})
test("includes east and south edges, clamps poles and preserves leading quadkey zeros", () => {
  expect(calculate("0.000000000000001, -0.000000000000001", 1)).toMatchObject({
    xyz: "1/0/0",
  })
  expect(calculate("0,0", 1)).toMatchObject({ xyz: "1/1/1", quadkey: "3" })
  expect(calculate("90,-180", 3)).toMatchObject({
    xyz: "3/0/0",
    quadkey: "000",
    clipped: true,
  })
  expect(calculate("-90,180", 24)).toMatchObject({
    xyz: "24/16777215/16777215",
    clipped: true,
  })
  expect(calculate("35,6590699;139,7006793", 18)).toEqual(
    calculate(sample.tile)
  )
  expect(calculate("66.51326044311186,-90", 2)).toMatchObject({ xyz: "2/1/1" })
})
test("rejects invalid paths and coordinates", () => {
  expect(calculate("  ")).toBeNull()
  for (const raw of [
    "1/0/2",
    "0/1/0",
    "25/0/0",
    "z/2/3",
    "1/0/0.exe",
    "2/-1/0",
  ])
    expect(calculate(raw)).toBe("invalidTile")
  for (const raw of ["91,0", "0,181", "0", "1,2,3"])
    expect(calculate(raw, 18)).toBe("invalidPoint")
})
test("copies exact tile identifiers, validates both modes and clears stale values", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const enter = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  click(m.copy + " · " + m.xyz)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(sample.tile)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "0" } })
  screen.getByText(m.root)
  enter("９０，０")
  screen.getByText(m.clipped)
  enter("bad")
  screen.getByText(m.invalidPoint)
  click(m.example)
  screen.getByText(sample.tile)
  click(m.tile)
  enter("2/9/0")
  screen.getByText(m.invalidTile)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByRole("textbox"))
  click(m.example)
  screen.getByText(sample.tile)
})
test("round-trips northwest corners without rounding into adjacent tiles", () => {
  for (const tile of [
    sample.tile,
    "20/300001/500001",
    "24/0/0",
    "24/8388607/8388608",
  ]) {
    const result = calculate(tile)
    if (!result || typeof result === "string") throw Error()
    const [west, , , north] = result.bounds.split(", ")
    expect(calculate(north + ", " + west, Number(tile.split("/")[0]))).toEqual(
      result
    )
  }
})
