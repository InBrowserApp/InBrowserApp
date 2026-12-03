import { expect, it } from "vitest"
import type { Samples } from "./core/raw"
import { engineering, linearTicks, logTicks, plotData } from "./plot-data"

function create(points: number, y: (point: number) => number): Samples {
  return {
    plot: "Transient Analysis",
    points,
    stepped: false,
    complex: false,
    logarithmic: false,
    axis: { name: "time", kind: "time" },
    variables: [
      { name: "time", kind: "time" },
      { name: "V(out)", kind: "voltage" },
    ],
    x: (point) => point / 1e6,
    real: y,
    imaginary: () => 0,
  }
}

it("keeps positive and negative spikes in display buckets", () => {
  const data = create(8000, (point) =>
    point === 502 ? 6 : point === 507 ? -4 : 0
  )
  const plot = plotData(
    data,
    1,
    { start: 0, end: data.points },
    "magnitude",
    false
  )
  expect(plot.points.length).toBeLessThanOrEqual(1600)
  expect(plot.points.filter(Boolean)).toEqual(
    expect.arrayContaining([
      { i: 502, x: 502e-6, y: 6 },
      { i: 507, x: 507e-6, y: -4 },
    ])
  )
  expect(plot.yMax).toBeGreaterThan(6)
  expect(plot.yMin).toBeLessThan(-4)
})

it("preserves gaps and omits samples without a positive log coordinate", () => {
  const data = create(5, (point) => (point === 2 ? NaN : point))
  const plot = plotData(
    data,
    1,
    { start: 0, end: data.points },
    "magnitude",
    true
  )
  expect(plot.xMin).toBe(1e-6)
  expect(plot.points.map((point) => point?.i)).toEqual([1, undefined, 3, 4])
  const empty = plotData(
    create(1, () => NaN),
    1,
    { start: 0, end: 1 },
    "magnitude",
    true
  )
  expect(empty.points).toEqual([])
  expect(empty.xMax).toBe(1)
})

it("breaks the trace at an invalid horizontal coordinate", () => {
  const data = {
    ...create(5, (point) => point),
    x: (point: number) => (point === 2 ? NaN : point),
  }
  const plot = plotData(data, 1, { start: 0, end: 5 }, "magnitude", false)
  expect(plot.points.map((point) => point?.i)).toEqual([0, 1, undefined, 3, 4])
  expect([plot.xMin, plot.xMax]).toEqual([0, 4])
})

it("chooses scaled engineering units without scaling angles or unitless axes", () => {
  expect(engineering("s", 0, 0.003)).toEqual({ factor: 1e-3, label: "ms" })
  expect(engineering("Hz", 1, 8e6)).toEqual({ factor: 1e6, label: "MHz" })
  expect(engineering("°", 0, 0.1)).toEqual({ factor: 1, label: "°" })
  expect(engineering("", 0, 5)).toEqual({ factor: 1, label: "" })
})

it("uses readable intervals inside the actual linear axis bounds", () => {
  expect(linearTicks(0, 0.016, 4)).toEqual([0, 0.005, 0.01, 0.015])
  expect(linearTicks(-0.05971, 1.0549, 5)).toEqual([0, 0.25, 0.5, 0.75, 1])
  expect(linearTicks(5, 5, 4)).toEqual([5])
})

it("uses powers of ten for broad frequency sweeps and 2 and 5 for a short sweep", () => {
  expect(logTicks(99, 2e6, 4)).toEqual([100, 10000, 1000000])
  expect(logTicks(1, 10, 4)).toEqual([1, 2, 5, 10])
  expect(logTicks(3, 4, 3)).toEqual([3, 3.5, 4])
})
