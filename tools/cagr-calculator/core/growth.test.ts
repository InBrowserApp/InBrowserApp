import { expect, test } from "vitest"
import { calculate } from "./growth"

const growth = (
  start: string,
  end: string,
  years: string,
  months = "",
  lang = "en"
) => calculate({ start, end, years, months }, lang)
test("annualizes over elapsed months, including partial years", () => {
  expect(growth("10000", "13310", "3").result?.annual.display).toBe("10%")
  expect(growth("10000", "13310", "3").result?.total.display).toBe("33.1%")
  expect(growth("100", "110", "", "6").result?.annual.display).toBe("21%")
  expect(growth("100", "150", "1", "6")).toEqual(growth("100", "150", "", "18"))
  expect(growth("100", "150", "", "18").result?.annual.display).toBe(
    "≈ 31.0371%"
  )
})
test("handles losses, flat values, localized decimals and extreme changes", () => {
  expect(growth("10", "8.1", "2").result?.annual.text).toBe("-10%")
  expect(growth("1", "0", "3").result?.annual.display).toBe("-100%")
  expect(growth("1", "0.000000001", "", "1").result?.annual.display).toBe(
    "≈ -100%"
  )
  expect(growth("100", "100", "3").result?.annual.text).toBe("0%")
  expect(growth("1,5", "1,65", "1", "", "de").result?.annual.text).toMatch(
    /^10\s%$/
  )
  expect(
    growth("10000000000000000000", "10000000000000000001", "1").result?.annual
      .text
  ).toBe("1e-17%")
  expect(
    growth("1000000000", "999999999", "1", "", "tr").result?.annual.text
  ).toBe("-%1e-7")
  expect(growth("1", "1000", "3").result?.annual.display).toBe("900%")
  expect(growth("1", "1000000", "", "1").result?.annual.display).toBe(
    "≈ 1e+74%"
  )
  expect(growth("100", "500", "", "1", "de").result?.annual.display).toMatch(
    /^≈ 2,441406e\+10\s%$/
  )
  expect(growth("1", "1000", "", "1").result?.annual.display).toBe("≈ 1e+38%")
})
test("keeps missing values distinct from invalid numbers and periods", () => {
  expect(growth("1", "1", "")).toEqual({ errors: {}, result: null })
  expect(growth("0", "−1", "0").errors).toEqual({
    start: "startError",
    end: "endError",
    years: "timeError",
  })
  expect(growth("1", "1", "", "0").errors.months).toBe("timeError")
  expect(growth("1", "1", "-1", "12").errors.years).toBe("timeError")
  expect(growth("1", "1", "1", "1.5").errors.months).toBe("timeError")
  expect(growth("1", "1", "1", "-12").errors.months).toBe("timeError")
  expect(growth("1e5", "123456789012345678901", "abc").errors).toEqual({
    start: "invalid",
    end: "invalid",
    years: "invalid",
  })
})
