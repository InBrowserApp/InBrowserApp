import { describe, expect, it } from "vitest"
import {
  candidateName,
  combinedBox,
  inputIssue,
  layerType,
  millimeterBox,
} from "./layers"
import { sampleFiles } from "./sample"

const header = "%FSLAX36Y36*%\n%MOMM*%\n"

describe("PCB layer import", () => {
  it("prefers the X2 file function over a conflicting filename", () => {
    expect(
      layerType("sample.gtl", header + "%TF.FileFunction,Copper,L2,Bot*%")
    ).toEqual({ kind: "copper", side: "bottom" })
    expect(
      layerType("sample.gbr", header + "G04 #@! TF.FileFunction,Profile,NP*")
    ).toMatchObject({ kind: "outline" })
  })

  it("recognizes RS-274X layer names and drill contents", () => {
    expect(layerType("zip/controller-F_Mask.gbr", header)).toEqual({
      kind: "solderMask",
      side: "top",
    })
    expect(layerType("controller.GKO", header)).toEqual({ kind: "outline" })
    expect(layerType("MaskBoard-F_Cu.gbr", header)).toEqual({
      kind: "copper",
      side: "top",
    })
    expect(layerType("OutlineTester-B_Mask.gbr", header)).toEqual({
      kind: "solderMask",
      side: "bottom",
    })
    expect(layerType("board.constructor", header)).toEqual({
      kind: "other",
      side: undefined,
    })
    expect(layerType("controller.G2", header)).toEqual({
      kind: "copper",
      side: "inner",
    })
    expect(layerType("controller.txt", "M48\nMETRIC\n")).toEqual({
      kind: "drill",
    })
    expect(layerType("readme.txt", "Fabrication notes")).toBeNull()
    expect(candidateName("layers/controller.drl")).toBe(true)
    expect(candidateName("__MACOSX/._controller.drl")).toBe(false)
  })

  it("validates geometry flags and ambiguous integer drill coordinates", () => {
    const drill = "M48\nMETRIC,LZ\n%\nX1234Y5678\nM30"
    expect(inputIssue(drill, "drill")).toBe("drillFormat")
    expect(
      inputIssue(drill.replace("METRIC,LZ", "METRIC,LZ,000.000"), "drill")
    ).toBeNull()
    expect(
      inputIssue(drill.replace("X1234Y5678", "X12.34Y56.78"), "drill")
    ).toBeNull()
    expect(inputIssue("M48\nR3X0.5Y0.5", "drill")).toBe("unsupported")
    expect(inputIssue("M48\nG91\nX1.0Y2.0", "drill")).toBe("unsupported")
    expect(inputIssue("M48\nG00X1.0Y1.0\nM15\nG01X3.0Y1.0", "drill")).toBe(
      "unsupported"
    )
    expect(inputIssue("M48\nMETRIC\nX1.0Y1.0G85X3.0Y1.0", "drill")).toBeNull()
    expect(inputIssue("%FSLIX36Y36*%", "copper")).toBe("unsupported")
    expect(inputIssue(header + "%LR90*%", "copper")).toBe("unsupported")
    expect(inputIssue(header + "X1Y2D03*", "copper")).toBe("badLayer")
    expect(inputIssue("not a fabrication layer", "outline")).toBe("badLayer")
  })

  it("ships a readable example of each useful layer", async () => {
    const files = sampleFiles()
    const kinds = await Promise.all(
      files.map(async (file) => {
        const contents = await file.text()
        const layer = layerType(file.name, contents)!
        expect(inputIssue(contents, layer.kind)).toBeNull()
        return layer.kind
      })
    )
    expect(kinds).toEqual([
      "outline",
      "copper",
      "copper",
      "solderMask",
      "silkscreen",
      "drill",
    ])
  })
})

describe("shared PCB coordinates", () => {
  it("aligns differently sized inch and millimeter layers in a Y-down view", () => {
    const plot = millimeterBox([25400, 50800, 50800, 50800], "mm")!
    const hole = millimeterBox([1500, 2500, 1000, 1000], "in")!
    const rounded = (values: number[]) =>
      values.map((value) => Number(value.toFixed(5)))
    expect(rounded(plot)).toEqual([25.4, -101.6, 50.8, 50.8])
    expect(rounded(hole)).toEqual([38.1, -88.9, 25.4, 25.4])
    expect(rounded(combinedBox([hole, plot]))).toEqual(rounded(plot))
    expect(millimeterBox([0, 0, 0, 1], "mm")).toBeNull()
  })
})
