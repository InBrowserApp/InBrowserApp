// @vitest-environment jsdom
import { describe, expect, it } from "vitest"
import { convertFormula } from "./convert"

function render(source: string, override?: boolean) {
  const result = convertFormula(source, override)
  if (result.state !== "converted") throw new Error(result.state)
  const xml = new DOMParser().parseFromString(result.mathml, "application/xml")
  expect(xml.documentElement.localName).toBe("math")
  expect(xml.documentElement.namespaceURI).toBe(
    "http://www.w3.org/1998/Math/MathML"
  )
  expect(xml.querySelector("parsererror")).toBeNull()
  return { result, math: xml.documentElement }
}

describe("convertFormula", () => {
  it("produces one namespace-qualified MathML element from a fraction and root", () => {
    const { result, math } = render("\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}")
    expect(result.display).toBe(true)
    expect(math.getAttribute("display")).toBe("block")
    expect(math.querySelector("mfrac msqrt msup")).not.toBeNull()
  })

  it.each([
    [" $x^2$ ", false],
    ["\\(x^2\\)", false],
    ["$$x^2$$", true],
    ["\\[x^2\\]", true],
  ])(
    "follows outer math delimiters %s unless overridden",
    (source, display) => {
      expect(render(source).result.display).toBe(display)
      const explicit = render(source, !display)
      expect(explicit.result.display).toBe(!display)
      expect(explicit.math.getAttribute("display")).toBe(
        !display ? "block" : null
      )
    }
  )

  it("renders matrices and escapes XML text values", () => {
    const { math } = render("\\begin{matrix}1&2\\\\3&4\\end{matrix}")
    expect(math.querySelectorAll("mtr")).toHaveLength(2)
    expect(render("\\text{R\\&D}").math.textContent).toBe("R&D")
  })

  it("preserves automatic numbers and alignment in the exported MathML", () => {
    const { math } = render("\\begin{align}a&=b\\\\c&=d\\end{align}")
    expect(
      Array.from(math.querySelectorAll("mtext"), (node) => node.textContent)
    ).toEqual(["(1)", "(2)"])
    expect(
      math.querySelector("mtd.tml-right")?.getAttribute("style")
    ).toContain("text-align:right;")
    expect(math.querySelector("mtd.tml-left")?.getAttribute("style")).toContain(
      "text-align:left;"
    )
    expect(math.querySelector("span")).toBeNull()

    const tagged = render("\\begin{align}a&=b\\tag{4}\\\\c&=d\\end{align}")
    expect(
      Array.from(
        tagged.math.querySelectorAll("mtext"),
        (node) => node.textContent
      )
    ).toEqual(["(4)", "(1)"])
  })

  it("treats empty input and incomplete, unsupported or unsafe commands separately", () => {
    expect(convertFormula("  ")).toEqual({ state: "empty", display: true })
    expect(convertFormula("$$")).toEqual({ state: "empty", display: false })
    expect(convertFormula("\\frac{x")).toEqual({
      state: "invalid",
      display: true,
    })
    expect(convertFormula("$")).toEqual({ state: "invalid", display: true })
    expect(convertFormula("\\ref{eq}")).toEqual({
      state: "invalid",
      display: true,
    })
    expect(convertFormula("x+\\eqref{eq}")).toEqual({
      state: "invalid",
      display: true,
    })
    expect(
      convertFormula("\\includegraphics{https://example.org/tracker}")
    ).toEqual({ state: "invalid", display: true })
  })

  it("keeps macros scoped to the current conversion", () => {
    expect(
      render("\\gdef\\localformula{x^2}\\localformula").math.textContent
    ).toBe("x2")
    expect(convertFormula("\\localformula")).toEqual({
      state: "invalid",
      display: true,
    })
  })
})
