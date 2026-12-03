import { describe, expect, it, vi } from "vitest"
import { checkCoverage } from "./coverage"

describe("font coverage", () => {
  it("checks each code point once and counts repeats in the text", () => {
    const hasCharacter = vi.fn((point: number) => point === 65)
    expect(checkCoverage("A 漢字 漢 かな 🧪🧪\n\u0301", hasCharacter)).toEqual({
      checked: 7,
      covered: 1,
      missing: [
        { character: "漢", codePoint: "U+6F22", occurrences: 2 },
        { character: "字", codePoint: "U+5B57", occurrences: 1 },
        { character: "か", codePoint: "U+304B", occurrences: 1 },
        { character: "な", codePoint: "U+306A", occurrences: 1 },
        { character: "🧪", codePoint: "U+1F9EA", occurrences: 2 },
        { character: "\u0301", codePoint: "U+0301", occurrences: 1 },
      ],
    })
    expect(hasCharacter).toHaveBeenCalledTimes(7)
  })

  it("skips spaces, controls, variation selectors and isolated surrogates", () => {
    const hasCharacter = vi.fn(() => false)
    expect(
      checkCoverage(
        "\n\t\u0001\u3000\u00a0\u200d\ufe0f\ud800\u{e0100}",
        hasCharacter
      )
    ).toEqual({ checked: 0, covered: 0, missing: [] })
    expect(hasCharacter).not.toHaveBeenCalled()
  })
})
