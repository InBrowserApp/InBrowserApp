import { renderToString } from "react-dom/server"
import { fireEvent, render, screen } from "@testing-library/react"
import { test, expect } from "vitest"
import Client from "./client"
import { calculate, example } from "./core/resin"
import m from "./messages/en.json"

const values = example.values
test("splits the allowance across both components", () => {
  const r = calculate({ ...example, values: { ...values, extra: "10" } }, "en")
  expect(r.net?.toString()).toBe("300")
  expect(r.total?.toString()).toBe("330")
  expect(r.split?.resin.toString()).toBe("220")
  expect(r.split?.hardener.toString()).toBe("110")
})
test("uses the radius, mixed units and localized input", () => {
  const r = calculate(
    {
      ...example,
      mode: "round",
      values: {
        ...values,
        depth: "１０",
        diameter: "０，１",
        length: "",
        width: "",
      },
      selected: { ...example.selected, diameter: "m" },
    },
    "de"
  )
  expect(r.net?.toNumber()).toBeCloseTo(25 * Math.PI, 12)
  expect(r.errors).toEqual({})
  const inch = calculate(
    {
      ...example,
      values: { ...values, length: "1", width: "1", depth: "1" },
      selected: { ...example.selected, length: "ft", width: "in", depth: "in" },
    },
    "en"
  )
  expect(inch.total?.toString()).toBe("196.644768")
})
test("handles known amounts without applying geometry losses", () => {
  const weight = calculate(
    {
      ...example,
      mode: "weight",
      values: {
        ...values,
        weight: "150",
        extra: "50",
        resin: "100",
        hardener: "50",
      },
    },
    "en"
  )
  expect(weight.split?.resin.toString()).toBe("100")
  expect(weight.split?.hardener.toString()).toBe("50")
  expect(weight.net).toBeUndefined()
  const volume = calculate(
    {
      ...example,
      mode: "volume",
      values: { ...values, volume: "1" },
      selected: { ...example.selected, volume: "US fl oz" },
    },
    "en"
  )
  expect(volume.total?.toString()).toBe("29.5735295625")
})
test("separates incomplete fields from invalid values and hides an invalid split", () => {
  expect(
    calculate(
      {
        ...example,
        values: {
          ...values,
          depth: "",
          length: "0",
          extra: "101",
          resin: "-1",
          hardener: "1e9",
        },
      },
      "en"
    ).errors
  ).toEqual({
    length: "positive",
    extra: "range",
    resin: "positive",
    hardener: "positive",
  })
  const r = calculate(
    { ...example, values: { ...values, hardener: "", extra: "100" } },
    "en"
  )
  expect(r.errors).toEqual({})
  expect(r.total?.toString()).toBe("600")
  expect(r.split).toBeUndefined()
  expect(
    calculate({ ...example, values: { ...values, extra: "-1" } }, "en").total
  ).toBeUndefined()
})
test("clears ratios on a change of basis and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("200 mL")
  expect(screen.queryByText(m.net)).toBeNull()
  change(m.resin, "\u202E2")
  expect(screen.getByLabelText(m.resin)).toHaveProperty("value", "2")
  screen.getByText("2 : 1")
  change(m.extra + " (%)", "")
  screen.getByText("300 mL")
  change(m.mode, "weight")
  expect(screen.getByLabelText(m.resin)).toHaveProperty("value", "")
  change(m.amount, "150")
  change(m.resin, "100")
  change(m.hardener, "50")
  screen.getByText("100 g")
  change(m.mode, "volume")
  expect(screen.getByLabelText(m.hardener)).toHaveProperty("value", "")
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("200 mL")
  expect(screen.queryByText(m.net)).toBeNull()
})

test("locks the sample until interactive calculations are ready", () => {
  const host = document.createElement("div")
  host.innerHTML = renderToString(<Client lang="en" messages={m} />)
  expect(host.querySelector("fieldset")?.disabled).toBe(true)
})
