import { describe, expect, it } from "vitest"
import { getDesignKind } from "./design"

describe("KiCad file detection", () => {
  it("detects KiCad 6 and later by content, including parentheses in strings", () => {
    expect(
      getDesignKind(
        '\uFEFF(kicad_pcb (version 20211014) (property "A" "\\")"))'
      )
    ).toBe("board")
    expect(getDesignKind("(kicad_sch\n (version 20250114)\n)")).toBe(
      "schematic"
    )
  })

  it("rejects truncated, concatenated and legacy files", () => {
    for (const file of [
      "(kicad_pcb (version 20241229)",
      "(kicad_sch (version 20250114)) (extra)",
      "(kicad_pcb (version 20171130))",
      "EESchema Schematic File Version 4",
    ]) {
      expect(() => getDesignKind(file)).toThrow("Expected a complete KiCad")
    }
  })
})
