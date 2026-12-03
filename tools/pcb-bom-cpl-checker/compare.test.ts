import { describe, expect, it } from "vitest"
import { utils, write } from "xlsx"
import { compareAssembly, readAssembly } from "./compare"
import { exampleFiles } from "./example"
import { readAssemblyFile } from "./read"

describe("PCB BOM and CPL", () => {
  it("reports the differences in the example uploads", async () => {
    const files = exampleFiles()
    const [bom, cpl] = await Promise.all([
      readAssemblyFile(files.BOM, "BOM"),
      readAssemblyFile(files.CPL, "CPL"),
    ])
    expect(compareAssembly(bom!.table, cpl!.table)).toEqual({
      bom: 5,
      cpl: 5,
      matched: 4,
      findings: [
        { kind: "bomOnly", file: "BOM", ref: "R3", rows: [2] },
        { kind: "cplOnly", file: "CPL", ref: "C2", rows: [7] },
        { kind: "duplicate", file: "CPL", ref: "R2", rows: [3, 4] },
        { kind: "coordinate", file: "CPL", ref: "C1", rows: [5] },
      ],
    })
  })

  it("matches grouped, zero-padded and mixed-case reference designators", () => {
    const bom = readAssembly(
      [["Reference"], ["r01 - R03; C1 C2"], ["R01"]],
      "BOM"
    )!
    const cpl = readAssembly(
      [
        ["reference designator", "X (mm)", "Y (mm)"],
        ["R01", "0", "-0.0"],
        ["r02", "−1.5", "1,25 mm"],
        ["R03", "2mil", "0"],
        ["C1", "1", "1"],
        ["C2", "1", "0"],
      ],
      "CPL"
    )!
    expect(compareAssembly(bom, cpl)).toMatchObject({
      bom: 5,
      cpl: 5,
      matched: 5,
      findings: [{ kind: "duplicate", file: "BOM", ref: "r01", rows: [2, 3] }],
    })
  })

  it("reports row-level problems and does not match an ambiguous placement", () => {
    const cpl = readAssembly(
      [
        ["Designator", "PosX", "PosY"],
        ["R1, R2", "0", "0"],
        ["", "0", "0"],
        ["C1", "NaN", "Infinity"],
      ],
      "CPL"
    )!
    expect([...cpl.refs.keys()]).toEqual(["C1"])
    expect(cpl.findings).toEqual([
      { kind: "multipleReferences", file: "CPL", ref: "R1, R2", rows: [2] },
      { kind: "blankReference", file: "CPL", ref: "", rows: [3] },
      { kind: "coordinate", file: "CPL", ref: "C1", rows: [4] },
    ])
    expect(readAssembly([["Designator", "PosX"]], "CPL")).toBeNull()
    expect(() => readAssembly([["Designator"], ["R1", "R2"]], "BOM")).toThrow(
      "Invalid row width"
    )
  })

  it("reads KiCad position rows by their columns and preserves line numbers", async () => {
    const row = (
      ref: string,
      value: string,
      footprint: string,
      x: string,
      y: string
    ) =>
      [
        ref.padEnd(8),
        value.padEnd(11),
        footprint.padEnd(31),
        x.padStart(9),
        y.padStart(9),
        "0.0000".padStart(8),
        "top",
      ].join("  ")
    const file = new File(
      [
        [
          "### Footprint positions",
          "## Unit = mm, Angle = deg.",
          "# Ref     Val          Package                               PosX       PosY       Rot  Side",
          row("R1", "10k", "R_0603", "1.0", "-2.5"),
          row("R2", "10k", "0603", "", "-2.5"),
          "## End",
        ].join("\n"),
      ],
      "board.pos"
    )
    const result = await readAssemblyFile(file, "CPL")
    expect(result?.table.findings).toEqual([
      { kind: "coordinate", file: "CPL", ref: "R2", rows: [5] },
    ])
    expect(result?.table.refs.get("R1")).toEqual({ ref: "R1", rows: [4] })
  })

  it("selects a matching worksheet in a vendor workbook", async () => {
    const book = utils.book_new()
    utils.book_append_sheet(
      book,
      utils.aoa_to_sheet([["Assembly instructions"]]),
      "Read me"
    )
    const placement = utils.aoa_to_sheet([
      ["Designator", "Mid X", "Mid Y"],
      ["U1", 1200, 0],
      ["U2", new Date("2026-01-02T00:00:00Z"), 0],
      ["U3", 0, 0],
    ])
    placement.B4 = { t: "e", v: 7 }
    utils.book_append_sheet(book, placement, "Placement")
    const bytes = write(book, {
      type: "array",
      bookType: "xlsx",
    }) as ArrayBuffer
    const result = await readAssemblyFile(
      new File([bytes], "assembly.xlsx"),
      "CPL"
    )
    expect(result?.name).toBe("assembly.xlsx · Placement")
    expect(result?.table.findings).toEqual([
      { kind: "coordinate", file: "CPL", ref: "U2", rows: [3] },
      { kind: "coordinate", file: "CPL", ref: "U3", rows: [4] },
    ])
    expect(result?.table.refs.get("U1")).toEqual({ ref: "U1", rows: [2] })
  })
})
