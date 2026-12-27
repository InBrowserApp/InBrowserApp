import { it, expect } from "vitest"
import { defaults, plan } from "./plan"

it("rounds up each arm before combining traffic and estimating enrollment", () => {
  expect(plan(defaults, "en")).toMatchObject({
    each: 3841,
    total: 7682,
    days: 8,
    points: 2,
    lift: 0.2,
  })
  expect(
    plan({ ...defaults, baseline: "12", target: "10", traffic: "7681" }, "en")
  ).toMatchObject({ each: 3841, days: 2, points: -2, lift: -1 / 6 })
  expect(
    plan({ ...defaults, traffic: "", power: 90, alpha: 1 }, "en")
  ).toMatchObject({ each: 7281, days: null })
})

it("preserves narrow local decimal differences and complementary rates", () => {
  const low = plan({ ...defaults, baseline: "٠٫٠٠١", target: "٠٫٠٠٢" }, "ar")
  const high = plan({ ...defaults, baseline: "99,998", target: "99,999" }, "de")
  expect(low).toMatchObject({ each: 2354628, points: 0.001, lift: 1 })
  expect(high.each).toBe(low.each)
  expect(
    plan(
      {
        ...defaults,
        baseline: "５０",
        target: "５０．００１",
        alpha: 1,
        power: 95,
      },
      "ja"
    )
  ).toMatchObject({ each: 89070821987 })
})

it("withholds sparse comparisons and rejects invalid inputs", () => {
  expect(plan({ ...defaults, target: "99" }, "en").error).toBe("sparse")
  expect(plan({ ...defaults, baseline: "" }, "en").error).toBe("empty")
  expect(plan({ ...defaults, target: "10.0" }, "en").error).toBe("equal")
  for (const baseline of ["0", "-1", "1,000", "100", "1e1", "12.3456"])
    expect(plan({ ...defaults, baseline }, "en").error).toBe("rateError")
  expect(plan({ ...defaults, target: "N/A" }, "en").field).toBe("target")
  for (const traffic of ["0", "1.2", "1,000", "9007199254740992"])
    expect(plan({ ...defaults, traffic }, "en").error).toBe("trafficError")
})
