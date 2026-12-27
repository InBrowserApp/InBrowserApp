import { test, expect } from "vitest"
import { blank, calculate, example } from "./pitching"

test("works in outs and changes only ERA when the league basis changes", () => {
  const line = calculate(example, 9, "en")
  expect(line.outs).toBe("17")
  expect(line.result).toEqual({
    era: "3.18",
    whip: "1.059",
    k9: "11.12",
    bb9: "3.18",
    h9: "6.35",
    ratio: "3.50",
  })
  expect(calculate({ ...example, ip: "5,2" }, 7, "de").result).toEqual({
    ...line.result,
    era: "2.47",
  })
  expect(calculate({ ...example, ip: "５．２" }, 6, "ja").result?.era).toBe(
    "2.12"
  )
  expect(calculate({ ...example, ip: "٥٫٢" }, 9, "ar").result).toEqual(
    line.result
  )
})
test("distinguishes missing data, explicit zeroes, and undefined ratios", () => {
  expect(calculate({ ...blank, ip: ".1", er: "1" }, 9, "en").result).toEqual({
    era: "27.00",
    whip: "—",
    k9: "—",
    bb9: "—",
    h9: "—",
    ratio: "—",
  })
  expect(
    calculate(
      { ...example, ip: "8", h: "0", bb: "0", k: "1", er: "1" },
      9,
      "en"
    )
  ).toMatchObject({
    outs: "24",
    zeroWalks: true,
    result: { era: "1.13", whip: "0.000", ratio: "—" },
  })
  expect(calculate({ ...blank, ip: "1", bb: "0" }, 9, "en").zeroWalks).toBe(
    false
  )
  expect(calculate({ ...blank, ip: "1", h: "0" }, 9, "en").result?.whip).toBe(
    "—"
  )
  expect(
    calculate({ ...blank, ip: "16", bb: "1", h: "0" }, 9, "en").result?.whip
  ).toBe("0.063")
})
test("rejects impossible outs and non-integer counts", () => {
  expect(calculate(blank, 9, "en").error).toBe("missing")
  expect(calculate({ ...example, ip: "0.0" }, 9, "en").error).toBe("noOuts")
  for (const ip of ["3.", "2.00", "1.2.1", "1.3", "-2", "2.a", "٢.٢", "1/3"]) {
    expect(calculate({ ...example, ip }, 9, "en").error).toBe("badIP")
  }
  expect(
    calculate({ ...example, h: "10000000", k: "1.5" }, 9, "en")
  ).toMatchObject({ error: "badCount", invalid: ["h", "k"] })
})
