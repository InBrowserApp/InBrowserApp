import { parseGcodeToIR } from "@chestnutlabs/gcode-parser"
import { MoveKind } from "@chestnutlabs/toolpath-core"
import { describe, expect, it } from "vitest"

describe("print layer indexing", () => {
  it("retains the initial angled purge move and indexes the planar print", () => {
    const { ir } = parseGcodeToIR(
      new TextEncoder().encode(`G21
G90
M83
G0 X30 Y-7 Z10
G0 E30 X40 Z0.2
G0 X70 E9
G0 X95 Y95
G1 X105 E1
G0 Z0.4
G1 X95 E1
G0 Z0.6
G1 X105 E1
`)
    )
    expect(ir.layers.map((layer) => layer.z)).toEqual([0.2, 0.4, 0.6])
    expect(
      ir.segments.kind.filter((kind) => kind & MoveKind.Extrude)
    ).toHaveLength(5)
  })

  it("keeps a nonplanar print viewable without inventing a layer index", () => {
    const { ir } = parseGcodeToIR(
      new TextEncoder().encode(`G21
G90
M83
G0 Z0.2
G1 X10 E1
G0 Y5
G1 X0 Z1 E1
G1 Y0 Z2 E1
`)
    )
    expect(ir.header.capabilities.layers).toBe("unavailable")
    expect(
      ir.segments.kind.filter((kind) => kind & MoveKind.Extrude)
    ).toHaveLength(3)
  })
})
