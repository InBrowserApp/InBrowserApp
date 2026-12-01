import { textContrastThresholds } from "@workspace/color-contrast"
import { describe, expect, test } from "vitest"
import {
  contrastMatrix,
  displayedRatio,
  examplePalette,
  matrixCsv,
  readPalette,
} from "./matrix"

describe("color contrast matrix", () => {
  test("reads shorthand, mixed separators and distinct colors without dropping order", () => {
    expect(
      readPalette("#fff, #172438\n #FFF；#2d6a4f #abc、#00ff00; #ABCDEF")
    ).toEqual({
      colors: [
        "#FFFFFF",
        "#172438",
        "#2D6A4F",
        "#AABBCC",
        "#00FF00",
        "#ABCDEF",
      ],
      invalid: false,
      overLimit: false,
    })
    expect(readPalette(examplePalette).colors).toHaveLength(5)
  })

  test("skips malformed and translucent tokens and accepts an empty draft", () => {
    expect(readPalette("  ;, ")).toEqual({
      colors: [],
      invalid: false,
      overLimit: false,
    })
    expect(readPalette("#AABBCC77 #zz00ff #0ff0 #111223 111223 #1")).toEqual({
      colors: ["#111223"],
      invalid: true,
      overLimit: false,
    })
  })

  test("distinguishes 32 unique colors from 33 even with duplicates", () => {
    const values = Array.from(
      { length: 32 },
      (_, index) => `#${index.toString(16).padStart(6, "0")}`
    )
    expect(readPalette(values.join(",") + ", #000").overLimit).toBe(false)
    expect(readPalette(values.join(",") + ", #AABBCC").overLimit).toBe(true)
  })

  test("computes exact WCAG ratios before pass comparisons and avoids rounding up at a threshold", () => {
    const [white, black, near] = contrastMatrix([
      "#FFFFFF",
      "#000000",
      "#6A7B6D",
    ])
    expect(white).toEqual([1, 21, near![0]])
    expect(black![1]).toBe(1)
    expect(near![2]).toBe(1)
    expect(white![2]).toBeCloseTo(4.499829808186142, 12)
    expect(white![2]).toBeLessThan(textContrastThresholds.aaNormal)
    expect(displayedRatio(white![2]!)).toBe(4.49)
    expect(displayedRatio(4.5)).toBe(4.5)
    expect(white![2]).toBeGreaterThan(textContrastThresholds.aaLarge)
  })

  test("exports the same ordered matrix with complete numerical precision", () => {
    const colors = ["#FFFFFF", "#6A7B6D"]
    const ratios = contrastMatrix(colors)
    expect(matrixCsv("Text, background", colors, ratios)).toBe(
      `"Text, background",#FFFFFF,#6A7B6D\r\n#FFFFFF,1,${ratios[0]![1]}\r\n#6A7B6D,${ratios[1]![0]},1\r\n`
    )
  })
})
