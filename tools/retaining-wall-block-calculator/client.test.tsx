import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { estimate, example, type Field } from "./core/wall"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
function calc(changes: Partial<Record<Field, string>> = {}) {
  return estimate({ ...example("metric", "en"), ...changes }, "metric", "en")
}

test("rounds up per course and then adds whole spare units to each order", () => {
  expect(calc().result).toEqual({
    per: "16",
    courses: "6",
    bare: "96",
    order: "101",
    caps: "14",
    actual: "800",
  })
  expect(estimate(example("us", "en"), "us", "en").result).toMatchObject({
    order: "101",
    caps: "14",
    actual: "32",
  })
  expect(
    estimate(
      { ...example("metric", "de"), depth: "１００，５", waste: "５％" },
      "metric",
      "de"
    ).result
  ).toMatchObject({ actual: "799,5", order: "101" })
  expect(calc({ length: "6", depth: "0", waste: "", cap: "" }).result).toEqual({
    per: "15",
    courses: "5",
    order: "75",
    bare: "75",
    caps: undefined,
    actual: "750",
  })
  expect(
    calc({ length: "6.0000000001", depth: "0.000000001", waste: "6.25" }).result
  ).toMatchObject({ order: "102", actual: "899.999999999" })
})
test("requires explicit embedment and rejects invalid inputs", () => {
  expect(calc({ depth: "" }).result).toBeUndefined()
  expect(
    calc({
      length: "-1",
      height: "0",
      depth: "-1",
      rise: "1e2",
      width: "1234567890123",
      waste: "-1%",
      cap: "0",
    }).errors
  ).toEqual({
    length: "positive",
    height: "positive",
    depth: "negative",
    rise: "invalid",
    width: "invalid",
    waste: "negative",
    cap: "positive",
  })
  expect(calc({ waste: "%5" }).result?.order).toBe("101")
})
test("keeps plans separate and drops stale quantities after editing", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: RegExp, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(/Cap length/, "\u200f")
  expect(screen.queryByText(m.caps)).toBeNull()
  click(m.us)
  expect(screen.getByText("32 in")).toBeTruthy()
  click(m.metric)
  expect(screen.queryByText(m.caps)).toBeNull()
  edit(/Block height/, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText("101")).toBeNull()
  edit(/Block height/, "")
  expect(screen.getByText(m.prompt)).toBeTruthy()
  click(m.reset)
  expect(screen.getByText(m.caps)).toBeTruthy()
  cleanup()
  render(<Client lang="ar" messages={m} />)
  expect(screen.getByText(m.order)).toBeTruthy()
})

test.each(["de", "fr", "en", "ar"])(
  "accepts the displayed height as input in %s",
  (lang) => {
    const plan = {
      ...example("metric", lang),
      height: "1200",
      waste: lang === "ar" ? "٪٥" : "5",
    }
    const before = estimate(plan, "metric", lang).result!
    expect(before.actual).toBe(
      new Intl.NumberFormat(lang, { useGrouping: false }).format(1250)
    )
    expect(
      estimate({ ...plan, height: before.actual }, "metric", lang).result
    ).toEqual(before)
  }
)
