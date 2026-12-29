import { expect, it } from "vitest"
import { calculate } from "./eps"

it("keeps a one-cent preferred dividend in the displayed earnings and EPS", () => {
  const { result } = calculate(
    { income: "100000000000000", preferred: "0.01", shares: "100" },
    "en"
  )
  expect(result).toEqual({
    available: "99,999,999,999,999.99",
    eps: "999999999999.9999",
  })
})
