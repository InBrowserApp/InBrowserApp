import { expect, test } from "vitest"
import { calculate, example } from "./yardage"

test("keeps a partial last row and rounds to the next eighth yard", () => {
  expect(calculate(example("in"), "in", "en").result).toMatchObject({
    straight: { across: 3, rows: 4, used: 40, buy: 1.125 },
    rotated: { across: 4, rows: 3, used: 36, buy: 1 },
  })
})

test("accounts for shrinkage across and along the bolt before rounding", () => {
  const input = { ...example("cm"), bolt: "100", length: "27", shrink: "10" }
  expect(calculate(input, "cm", "en").result?.straight).toEqual({
    across: 3,
    rows: 4,
    used: 108,
    buy: 1.2,
  })
  expect(
    calculate({ ...input, bolt: "99,99" }, "cm", "de").result?.straight
  ).toEqual({
    across: 2,
    rows: 5,
    used: 135,
    buy: 1.5,
  })
})

test("supports mixed fractions and warns when only rotated pieces fit", () => {
  const input = {
    ...example("in"),
    bolt: "10½",
    width: "11 1/4",
    shrink: "",
    count: "2",
  }
  expect(calculate(input, "in", "en").result).toMatchObject({
    straight: null,
    rotated: { across: 1, rows: 2, used: 22.5, buy: 0.625 },
  })
})

test("distinguishes incomplete fields from invalid measurements", () => {
  const input = {
    ...example("cm"),
    width: "",
    length: "1/3",
    count: "1.5",
    bolt: "0",
    shrink: "51",
  }
  expect(calculate(input, "cm", "en")).toEqual({
    errors: {
      length: "dimension",
      count: "quantity",
      bolt: "dimension",
      shrink: "percent",
    },
  })
  expect(
    calculate({ ...input, bolt: "1".repeat(33) }, "cm", "en").errors.bolt
  ).toBe("dimension")
})
test("allows the percent sign on either side of a shrinkage rate", () => {
  for (const shrink of ["%5", "5 %", "5％", "5"])
    expect(
      calculate({ ...example("cm"), shrink }, "cm", "tr").result?.size.shrink
    ).toBe(5)
  expect(
    calculate({ ...example("in"), shrink: "%" }, "in", "en").errors.shrink
  ).toBe("percent")
})
test("rejects excessively long percentage input before parsing", () => {
  expect(
    calculate(
      { ...example("cm"), shrink: "5" + " ".repeat(20000) + "x" },
      "cm",
      "en"
    ).errors.shrink
  ).toBe("percent")
})
