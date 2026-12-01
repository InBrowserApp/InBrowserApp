import { describe, expect, it } from "vitest"
import { exportEquation } from "./export"
import { examples } from "./notation"

describe("equation SVG export", () => {
  it.each(examples)(
    "exports the %s example as independent vector artwork",
    async (_, latex) => {
      const blob = await exportEquation(latex, "svg")
      const markup = await blob.text()
      const svg = new DOMParser().parseFromString(
        markup,
        "image/svg+xml"
      ).documentElement

      expect(blob.type).toBe("image/svg+xml")
      expect(svg.localName).toBe("svg")
      expect(svg.namespaceURI).toBe("http://www.w3.org/2000/svg")
      expect(Number(svg.getAttribute("width"))).toBeGreaterThan(0)
      expect(Number(svg.getAttribute("height"))).toBeGreaterThan(0)
      expect(svg.querySelector("path")).not.toBeNull()
      expect(svg.querySelector("use, image, script")).toBeNull()
    }
  )

  it("rejects an unknown command instead of exporting an error glyph", async () => {
    await expect(
      exportEquation(String.raw`\badcommand{x}`, "svg")
    ).rejects.toThrow("Invalid LaTeX")
  })
})
