import { expect, test } from "vitest"
import { calculate } from "./sales"

function sales(
  fixed: string,
  price: string,
  cost: string,
  planned = "",
  lang = "en"
) {
  return calculate({ fixed, price, cost, planned }, lang)
}

test("rounds only the minimum units up and uses them for revenue", () => {
  const result = sales("1000", "25", "13", "83").result!
  expect(result.minimum?.toFixed()).toBe("84")
  expect(result.revenue?.toFixed()).toBe("2100")
  expect(result.profit?.toFixed()).toBe("-4")
  expect(sales("1000", "25", "13", "84").result?.profit?.toFixed()).toBe("8")
  expect(sales("0,3", "0,4", "0,3", "", "de").result?.minimum?.toFixed()).toBe(
    "3"
  )
  expect(
    sales("99999999999999999999", "0.01", "0").result?.minimum?.toFixed()
  ).toBe("9999999999999999999900")
})

test("distinguishes unreachable, zero and constant break-even volumes", () => {
  const loss = sales("150", "5", "6", "20").result!
  expect(loss.minimum).toBeNull()
  expect(loss.note).toBe("impossible")
  expect(loss.profit?.toFixed()).toBe("-170")
  expect(sales("150", "5", "5").result?.note).toBe("impossible")
  expect(sales("0", "5", "5").result?.note).toBe("flat")
  expect(sales("0", "5", "6").result?.note).toBe("loss")
  expect(sales("0", "5", "0", "0").result?.minimum?.toFixed()).toBe("0")
})

test("invalid optional forecasts do not hide a valid threshold", () => {
  expect(sales("1", "2", "1", "1.2").errors.planned).toBe("quantity")
  expect(sales("1", "2", "1", "-1").result?.minimum?.toFixed()).toBe("1")
  expect(sales("", "2", "1")).toEqual({ errors: {}, result: null })
  expect(sales("-1", "1e3", "1".repeat(21), "abc").errors).toEqual({
    fixed: "invalid",
    price: "invalid",
    cost: "invalid",
    planned: "invalid",
  })
})
