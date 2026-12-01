import { describe, expect, it } from "vitest"
import { drawMolecule } from "./draw"

describe("2D molecule depiction", () => {
  it.each([" CCO ", "c1ccccc1", "[Na+].[Cl-]", "C[C@H](O)Cl"])(
    "renders %s as an SVG image",
    (smiles) => {
      const result = drawMolecule(smiles)
      expect(result).toMatchObject({
        status: "ready",
        svg: expect.stringMatching(
          /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*viewBox="0 0 640 420"/
        ),
      })
    }
  )

  it("distinguishes blank input from errors and recovers", () => {
    expect(drawMolecule("   ")).toEqual({ status: "empty" })
    expect(drawMolecule("C1")).toEqual({ status: "invalid" })
    expect(drawMolecule(".")).toEqual({ status: "invalid" })
    expect(drawMolecule("CC(=O")).toEqual({ status: "invalid" })
    expect(drawMolecule("CC)")).toEqual({ status: "invalid" })
    expect(drawMolecule("C()")).toEqual({ status: "invalid" })
    expect(drawMolecule("C-")).toEqual({ status: "invalid" })
    expect(drawMolecule("C(-)")).toEqual({ status: "invalid" })
    expect(drawMolecule("0")).toEqual({ status: "invalid" })
    expect(drawMolecule("CCO\nCCC")).toEqual({ status: "invalid" })
    expect(drawMolecule("CCO")).toMatchObject({ status: "ready" })
  })
})
