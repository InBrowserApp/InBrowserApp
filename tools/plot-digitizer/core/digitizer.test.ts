import { describe, expect, it } from "vitest"
import {
  calibrate,
  coordinateText,
  toCsv,
  type Anchors,
  type Scales,
} from "./digitizer"

const linear: Scales = { x: "linear", y: "linear" }
const anchors: Anchors = {
  X1: { pixel: { x: 20, y: 90 }, value: "0" },
  X2: { pixel: { x: 120, y: 90 }, value: "10" },
  Y1: { pixel: { x: 10, y: 80 }, value: "0" },
  Y2: { pixel: { x: 10, y: 30 }, value: "100" },
}

describe("axis calibration", () => {
  it("maps distinct reference lines, interpolates and extrapolates", () => {
    const calibration = calibrate(anchors, linear, "en")
    expect(calibration.status).toBe("ready")
    if (calibration.status !== "ready") return

    expect(calibration.project({ x: 70, y: 55 })).toEqual({ x: 5, y: 50 })
    expect(calibration.project({ x: 20, y: 80 })).toEqual({ x: 0, y: 0 })
    expect(calibration.project({ x: 120, y: 30 })).toEqual({ x: 10, y: 100 })
    expect(calibration.project({ x: 130, y: 90 })).toEqual({ x: 11, y: -20 })
  })

  it("maps skewed axes with a shared origin and reversed X values", () => {
    const origin = { x: 20, y: 60 }
    const calibration = calibrate(
      {
        X1: { pixel: origin, value: "12" },
        X2: { pixel: { x: 120, y: 70 }, value: "2" },
        Y1: { pixel: origin, value: "0" },
        Y2: { pixel: { x: 40, y: 20 }, value: "20" },
      },
      linear,
      "en"
    )
    expect(calibration.status).toBe("ready")
    if (calibration.status !== "ready") return

    expect(calibration.project({ x: 55, y: 42.5 })).toEqual({ x: 9.5, y: 10 })
  })

  it("interpolates each logarithmic axis in log space and accepts scientific notation", () => {
    const calibration = calibrate(
      {
        X1: { ...anchors.X1, value: "1e-2" },
        X2: { ...anchors.X2, value: "1e2" },
        Y1: { ...anchors.Y1, value: "1e3" },
        Y2: { ...anchors.Y2, value: "1" },
      },
      { x: "logarithmic", y: "logarithmic" },
      "en"
    )
    expect(calibration.status).toBe("ready")
    if (calibration.status !== "ready") return

    expect(calibration.project({ x: 70, y: 55 })).toEqual({
      x: 1,
      y: Math.sqrt(1000),
    })
    expect(calibration.project({ x: 40_000, y: 55 })).toBeNull()
    expect(calibration.project({ x: 70, y: -10_000 })).toBeNull()
  })

  it("accepts decimal commas in localized inputs on a mixed-scale graph", () => {
    const calibration = calibrate(
      {
        ...anchors,
        X2: { ...anchors.X2, value: "2,5" },
        Y1: { ...anchors.Y1, value: "0,1" },
        Y2: { ...anchors.Y2, value: "10" },
      },
      { x: "linear", y: "logarithmic" },
      "fr"
    )
    expect(calibration.status).toBe("ready")
    if (calibration.status !== "ready") return

    expect(calibration.project({ x: 70, y: 55 })).toEqual({ x: 1.25, y: 1 })
  })

  it.each(["de", "fr"])(
    "reads printed decimal points and minus signs under %s",
    (language) => {
      const calibration = calibrate(
        {
          ...anchors,
          X1: { ...anchors.X1, value: "−0.125" },
          X2: { ...anchors.X2, value: "0.375" },
        },
        linear,
        language
      )
      expect(calibration.status).toBe("ready")
      if (calibration.status !== "ready") return
      expect(calibration.project({ x: 70, y: 55 })).toEqual({ x: 0.125, y: 50 })
    }
  )

  it("distinguishes incomplete or invalid values from degenerate geometry", () => {
    expect(
      calibrate(
        { ...anchors, X1: { ...anchors.X1, pixel: null } },
        linear,
        "en"
      ).status
    ).toBe("incomplete")
    expect(
      calibrate({ ...anchors, Y2: { ...anchors.Y2, value: "" } }, linear, "en")
        .status
    ).toBe("incomplete")
    expect(
      calibrate({ ...anchors, X2: { ...anchors.X2, value: "0" } }, linear, "en")
        .status
    ).toBe("differentValues")
    expect(
      calibrate(
        { ...anchors, Y1: { ...anchors.Y1, value: "oops" } },
        linear,
        "en"
      ).status
    ).toBe("differentValues")
    expect(
      calibrate(anchors, { x: "linear", y: "logarithmic" }, "en").status
    ).toBe("positiveValues")
    expect(
      calibrate(
        { ...anchors, X2: { ...anchors.X2, pixel: anchors.X1.pixel } },
        linear,
        "en"
      ).status
    ).toBe("axisGeometry")
    expect(
      calibrate(
        { ...anchors, Y2: { ...anchors.Y2, pixel: { x: 100, y: 80 } } },
        linear,
        "en"
      ).status
    ).toBe("axisGeometry")
  })
})

describe("coordinate export", () => {
  it("rounds floating-point display noise while preserving small values and click order", () => {
    expect(coordinateText(0.1 + 0.2)).toBe("0.3")
    expect(
      toCsv([
        { x: 4.5, y: -1e-18 },
        { x: 1, y: 0 },
      ])
    ).toBe("x,y\r\n4.5,-1e-18\r\n1,0\r\n")
  })

  it("exports distinct coordinates with a large offset", () => {
    expect(
      toCsv([
        { x: 1_700_000_000, y: 0 },
        { x: 1_700_000_000.001, y: 1 },
      ])
    ).toBe("x,y\r\n1700000000,0\r\n1700000000.001,1\r\n")
  })
})
