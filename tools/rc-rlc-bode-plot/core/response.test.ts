import { describe, expect, it } from "vitest"

import { probeRatio, ratioPosition, responsePlot } from "./plot"
import { formatFrequency, frequencyQuantity, readQuantity } from "./quantities"
import { createCircuit, responseAt } from "./response"

const resistance = 100
const capacitance = 100e-9
const inductance = 10e-3

function voltageAcross(
  real: number,
  imaginary: number,
  resistance: number,
  reactance: number
) {
  return {
    magnitude:
      20 *
      Math.log10(
        Math.hypot(real, imaginary) / Math.hypot(resistance, reactance)
      ),
    phase:
      ((Math.atan2(imaginary, real) - Math.atan2(reactance, resistance)) *
        180) /
      Math.PI,
  }
}

describe("passive filter responses", () => {
  it("reproduces the RC cutoff and the opposite low-pass and high-pass phase shifts", () => {
    const low = createCircuit("rcLow", 1e3, capacitance, 0)!
    const high = createCircuit("rcHigh", 1e3, capacitance, 0)!
    expect(low.corner).toBeCloseTo(1591.54943, 4)
    expect(responseAt(low, 1)!.magnitude).toBeCloseTo(-3.010299957)
    expect(responseAt(high, 1)!.magnitude).toBeCloseTo(-3.010299957)
    expect(responseAt(low, 1)!.phase).toBe(-45)
    expect(responseAt(high, 1)!.phase).toBe(45)
  })

  it("agrees with a voltage divider built from complex impedances", () => {
    for (const frequency of [0.1, 15, 500, 5032.92, 5e4, 1e9]) {
      const radians = 2 * Math.PI * frequency
      const xc = -1 / (radians * capacitance)
      const xl = radians * inductance
      for (const [mode, real, imaginary, reactance] of [
        ["rcLow", 0, xc, xc],
        ["rcHigh", resistance, 0, xc],
        ["rlcLow", 0, xc, xl + xc],
        ["rlcBand", resistance, 0, xl + xc],
        ["rlcHigh", 0, xl, xl + xc],
      ] as const) {
        const circuit = createCircuit(
          mode,
          resistance,
          capacitance,
          inductance
        )!
        const actual = responseAt(circuit, frequency / circuit.corner)!
        const expected = voltageAcross(real, imaginary, resistance, reactance)
        expect(actual.magnitude).toBeCloseTo(expected.magnitude, 8)
        expect(actual.phase).toBeCloseTo(expected.phase, 8)
      }
    }
  })

  it("calculates the Q and −3 dB bandwidth of a series RLC band-pass", () => {
    const circuit = createCircuit(
      "rlcBand",
      resistance,
      capacitance,
      inductance
    )!
    if (!("q" in circuit)) throw new Error("Expected an RLC circuit")
    expect(circuit.corner).toBeCloseTo(5032.92121, 4)
    expect(circuit.q).toBeCloseTo(Math.sqrt(10))
    expect(responseAt(circuit, 1)).toEqual({ magnitude: 0, phase: 0 })
    const upper = Math.hypot(1, 0.5 / circuit.q) + 0.5 / circuit.q
    expect(circuit.bandwidth).toBeCloseTo(circuit.corner * (upper - 1 / upper))
    expect(responseAt(circuit, 1 / upper)!.magnitude).toBeCloseTo(-3.010299957)
    expect(responseAt(circuit, upper)!.phase).toBeCloseTo(-45)
  })

  it("keeps very small and large positive frequency ratios finite", () => {
    for (const type of ["rcHigh", "rlcLow", "rlcHigh", "rlcBand"] as const) {
      const circuit = createCircuit(type, resistance, capacitance, inductance)!
      expect(Number.isFinite(responseAt(circuit, 1e-310)!.magnitude)).toBe(true)
      expect(Number.isFinite(responseAt(circuit, 1e300)!.magnitude)).toBe(true)
      expect(responseAt(circuit, 0)).toBeNull()
    }
    expect(createCircuit("rcLow", 1e308, 1e308, 0)).toBeNull()
    expect(createCircuit("rcLow", 1e200, 1e110, 0)?.corner).toBeGreaterThan(0)
    const circuit = createCircuit("rcLow", resistance, capacitance, 0)!
    expect(responseAt(circuit, Infinity, 350)).toEqual({
      magnitude: -7000,
      phase: -90,
    })
    expect(createCircuit("rlcBand", 1e-300, 1e-300, 1e300)).toBeNull()
  })
})

it("includes narrow resonance details and round-trips logarithmic marker positions", () => {
  const circuit = createCircuit("rlcLow", 0.1, capacitance, inductance)!
  const plot = responsePlot(circuit)
  expect(plot.points.find(({ x }) => x === 0.5)!.phase).toBe(-90)
  expect(
    Math.max(...plot.points.map(({ magnitude }) => magnitude))
  ).toBeGreaterThan(69)
  expect(
    plot.points.every(
      ({ x }, index, points) => index === 0 || x >= points[index - 1]!.x
    )
  ).toBe(true)
  for (const q of [0.001, Math.SQRT1_2 * (1 + 1e-8)]) {
    const resistance = Math.sqrt(inductance / capacitance) / q
    const circuit = createCircuit(
      "rlcLow",
      resistance,
      capacitance,
      inductance
    )!
    const { points } = responsePlot(circuit)
    expect(points[0]!.x).toBe(0)
    expect(points.at(-1)!.x).toBe(1)
  }
  for (const position of [0, 0.17, 0.5, 0.92, 1]) {
    expect(ratioPosition(probeRatio(position))).toBeCloseTo(position)
  }
})

it("keeps decimal and scientific frequency fields usable in other locales", () => {
  expect(readQuantity({ raw: "1,5", unit: "kΩ" }, "de")).toBe(1500)
  expect(readQuantity({ raw: "١٫٥", unit: "mH" }, "ar")).toBe(0.0015)
  expect(readQuantity({ raw: ".", unit: "nF" }, "en")).toBeNaN()
  expect(formatFrequency(1234, "de")).toBe("1,234 kHz")
  for (const locale of ["ar", "de", "ja"]) {
    for (const frequency of [1.25e-7, 1234.5, 2.5e18]) {
      expect(
        readQuantity(frequencyQuantity(frequency, locale), locale) / frequency
      ).toBeCloseTo(1, 10)
    }
  }
})
