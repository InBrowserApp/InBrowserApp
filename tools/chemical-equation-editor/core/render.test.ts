import { LiteBase } from "mathjax-full/js/adaptors/liteAdaptor.js"
import { describe, expect, it, vi } from "vitest"

import { renderChemistry } from "./render"

describe("renderChemistry", () => {
  it.each([
    ["Ca(OH)2", 'data-mml-node="msub"'],
    ["SO4^2-", 'data-mml-node="msup"'],
    ["^{14}_{6}C", 'data-mml-node="msubsup"'],
    ["CuSO4 . 5H2O", 'data-c="22C5"'],
    ["2H2(g) + O2(g) -> 2H2O(l)", 'data-c="27F6"'],
    ["A <=> B", 'data-mml-node="mover"'],
    ["A ->[heat][light] B", 'data-mml-node="munderover"'],
  ])("typesets %s as a standalone SVG", (source, notation) => {
    const result = renderChemistry(source)
    expect(result).toEqual({
      status: "ready",
      latex: `\\ce{${source}}`,
      svg: expect.stringMatching(
        /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="[1-9]\d*" height="[1-9]\d*".*<defs>.*<\/svg>$/s
      ),
    })
    expect(result.status === "ready" && result.svg).toContain(notation)
  })

  it("keeps an Arabic text label together for SVG text shaping", () => {
    const result = renderChemistry("A ->[{حرارة}] B")
    expect(result.status === "ready" && result.svg).toContain(">حرارة</text>")
  })

  it("accepts the copied mhchem LaTeX as input", () => {
    expect(renderChemistry(String.raw` \ce{ H2O } `)).toMatchObject({
      status: "ready",
      latex: String.raw`\ce{H2O}`,
    })
  })

  it("accepts escaped braces in an annotation", () => {
    expect(
      renderChemistry(String.raw`A ->[{\text{\{heat\}}}] B`)
    ).toMatchObject({
      status: "ready",
    })
  })

  it("keeps intrinsic dimensions when the renderer provides no viewBox", () => {
    const getAttribute = LiteBase.prototype.getAttribute
    using spy = vi
      .spyOn(LiteBase.prototype, "getAttribute")
      .mockImplementation(function (this: LiteBase, node, name, ns) {
        if (name === "viewBox") return undefined
        return getAttribute.call(this, node, name, ns)
      })
    expect(renderChemistry("H2O")).toMatchObject({ status: "ready" })
    expect(spy).toHaveBeenCalled()
  })

  it("recovers after SVG serialization fails", () => {
    using spy = vi
      .spyOn(LiteBase.prototype, "outerHTML")
      .mockImplementationOnce(() => {
        throw new Error("SVG serialization failed")
      })
    expect(renderChemistry("H2O")).toEqual({ status: "invalid" })
    expect(spy).toHaveBeenCalled()
    expect(renderChemistry("H2O")).toMatchObject({ status: "ready" })
  })

  it("omits links from exported SVG", () => {
    const result = renderChemistry(
      String.raw`A ->[{\mmlToken{mi}[href="https://example.test/"]{label}}] B`
    )
    expect(result.status).toBe("ready")
    if (result.status === "ready")
      expect(result.svg).not.toContain("example.test")
  })

  it("distinguishes blank input from invalid notation and permits correction", () => {
    expect(renderChemistry("  ")).toEqual({ status: "empty" })
    expect(renderChemistry("H2O}")).toEqual({ status: "invalid" })
    expect(renderChemistry("SO4^{")).toEqual({ status: "invalid" })
    expect(renderChemistry(String.raw`A ->[\unknownCommand] B`)).toEqual({
      status: "invalid",
    })
    expect(renderChemistry("SO4^{2-}")).toMatchObject({ status: "ready" })
  })
})
