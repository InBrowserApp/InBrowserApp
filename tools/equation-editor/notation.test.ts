import { describe, expect, it } from "vitest"
import { unwrapMath } from "./notation"

describe("LaTeX source", () => {
  it.each([
    ["  x+y  ", "x+y"],
    ["$x+y$", "x+y"],
    ["$$ x+y $$", "x+y"],
    [String.raw`\(x+y\)`, "x+y"],
    [String.raw`\[x+y\]`, "x+y"],
    ["$x+y", "$x+y"],
    ["$", "$"],
  ])("normalizes %s for the equation field", (source, expected) => {
    expect(unwrapMath(source)).toBe(expected)
  })
})
