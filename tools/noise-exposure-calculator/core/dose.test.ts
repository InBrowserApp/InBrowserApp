import { it, expect } from "vitest"
import { calculate } from "./dose"
function row(level: string, hours = "", minutes = "") {
  return { level, hours, minutes }
}
it("matches 3 dB exchange times and sums fractions before computing TWA", () => {
  for (const [level, hours, minutes] of [
    ["85", "8", ""],
    ["88", "4", ""],
    ["91", "2", ""],
    ["94", "1", ""],
    ["97", "", "30"],
    ["100", "", "15"],
  ] as const) {
    expect(calculate([row(level, hours, minutes)], "en").total?.fraction).toBe(
      1
    )
  }
  const result = calculate([row("85", "4"), row("91", "1"), row("")], "en")
  expect(result.total).toEqual({ fraction: 1, duration: 300, average: 85 })
  expect(calculate([row("85", "4")], "en").total?.average).toBe(82)
})
it("parses local measurements and prevents partial summaries", () => {
  expect(calculate([row("８５，５", "８")], "fr").total?.average).toBe(85.5)
  expect(calculate([row("٨٥", "٨")], "ar").total?.fraction).toBe(1)
  for (const l of [
    "",
    "79.9",
    "140.01",
    "-80",
    "85e0",
    "85 dBA",
    "1".repeat(13),
  ]) {
    const result = calculate([row("88", "4"), row(l, "1")], "en")
    expect(result.rows[1]?.error).toBe("levelError")
    expect(result.total).toBeUndefined()
  }
  for (const [h, m] of [
    ["", ""],
    ["-1", "30"],
    ["1.5", "0"],
    ["25", ""],
    ["1", "60"],
    ["1", "-1"],
    ["", "0.5"],
  ]) {
    expect(calculate([row("85", h, m)], "en").rows[0]?.error).toBe("timeError")
  }
  expect(calculate([row("80", "24")], "en").total?.duration).toBe(1440)
  expect(calculate([row("80", "24"), row("140", "", "1")], "en").tooLong).toBe(
    true
  )
})
