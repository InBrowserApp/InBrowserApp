import { expect, it } from "vitest"
import { magnitudePlot, smithPlot } from "./chart-geometry"
import type { Network } from "./core/touchstone"

const network: Network = {
  ports: 1,
  traces: ["S11"],
  reference: [50],
  points: [
    { hz: 2_400_000_000, values: [[0, 0]] },
    { hz: 2_400_000_001, values: [[0.5, 0]] },
    { hz: 2_400_000_002, values: [[0, 0]] },
  ],
}

it("renders an isolated finite sample without drawing false data at zero magnitude", () => {
  const plot = magnitudePlot(network, [0], 390, 440)
  expect(plot.paths[0]).toMatch(/^M[\d.]+,[\d.]+h0\.01$/)
  expect(plot.point(0, 0)[1]).toBe(Infinity)
  expect(plot.point(1, 0)[1]).toBeGreaterThan(plot.top)
})

it("places normalized reflection in the proper Smith chart quadrant", () => {
  const points: Network["points"] = [
    { hz: 1, values: [[0, 0]] },
    { hz: 2, values: [[1, 0]] },
    { hz: 3, values: [[0, 0.5]] },
  ]
  const plot = smithPlot({ ...network, points }, [0], 390, 440)
  expect(plot.point(0, 0)).toEqual([plot.cx, plot.cy])
  expect(plot.point(1, 0)).toEqual([plot.cx + plot.radius, plot.cy])
  expect(plot.point(2, 0)).toEqual([plot.cx, plot.cy - 0.5 * plot.radius])
})
