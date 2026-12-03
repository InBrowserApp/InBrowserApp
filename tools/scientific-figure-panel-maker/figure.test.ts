import { expect, it } from "vitest"
import { arrangeFigure, emptyCalibration, reorderPanels } from "./figure"
import type { Panel } from "./figure"

const source: Panel = {
  id: 1,
  name: "a.png",
  src: "data:image/png;base64,test",
  width: 420,
  height: 300,
}
const calibrated = {
  ...source,
  calibration: {
    enabled: true,
    pixels: "120",
    distance: "30",
    unit: "µm",
    length: "10",
  },
}

it("keeps a calibrated bar at its source proportion in different grids", () => {
  const panels = [calibrated, { ...source, id: 2, width: 300, height: 400 }]
  for (const columns of [1, 2]) {
    const result = arrangeFigure(panels, columns, 20)
    const [a, b] = result.tiles
    expect(result.columns).toBe(columns)
    expect(a?.letter).toBe("A")
    expect(a!.width / a!.height).toBeCloseTo(source.width / source.height)
    expect(b!.width / b!.height).toBeCloseTo(0.75)
    expect(a!.bar).toMatchObject({ length: 10, unit: "µm" })
    if (!a!.bar || "issue" in a!.bar) throw new Error("Missing bar")
    expect(a!.bar.width / a!.width).toBeCloseTo(40 / 420)
  }
})

it("identifies incomplete and oversized scales without modifying the requested length", () => {
  const calibration = calibrated.calibration
  const result = arrangeFigure(
    [
      { ...source, calibration: { ...emptyCalibration, enabled: true } },
      { ...source, calibration: { ...calibration, length: "3000" } },
      { ...source, calibration: { ...calibration, distance: "Infinity" } },
      { ...source, calibration: { ...calibration, enabled: false } },
    ],
    4,
    20
  )
  expect(result.tiles.map(({ bar }) => bar)).toEqual([
    { issue: "scaleIncomplete" },
    { issue: "barTooLong" },
    { issue: "scaleIncomplete" },
    undefined,
  ])
})

it("renumbers a new order while retaining calibration with the original image", () => {
  const panels = [calibrated, { ...source, id: 2 }, { ...source, id: 3 }]
  expect(reorderPanels(panels, 1, -1)).toBe(panels)
  expect(reorderPanels(panels, 3, 1)).toBe(panels)
  const reordered = reorderPanels(panels, 1, 1)
  const result = arrangeFigure(reordered, 3, 12)
  expect(result.tiles.map(({ letter, panel }) => [letter, panel.id])).toEqual([
    ["A", 2],
    ["B", 1],
    ["C", 3],
  ])
  expect(result.tiles[1]?.bar).toMatchObject({ length: 10 })
})

it("continues the panel sequence beyond Z and fits one panel to the full width", () => {
  const many = Array.from({ length: 28 }, (_, id) => ({ ...source, id }))
  expect(
    arrangeFigure(many, 4, 12)
      .tiles.slice(-3)
      .map(({ letter }) => letter)
  ).toEqual(["Z", "AA", "AB"])
  expect(arrangeFigure([source], 4, 12).columns).toBe(1)
})

it("keeps exact calibration for a narrow image and accepts a full-width scale bar", () => {
  const narrow = {
    ...calibrated,
    width: 40,
    height: 2000,
  }
  const [tile] = arrangeFigure([narrow], 1, 20).tiles
  expect(tile!.width).toBeLessThan(30)
  expect(tile!.bar).toEqual({ length: 10, unit: "µm", width: tile!.width })
})
