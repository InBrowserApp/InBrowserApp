import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { estimate, type Plan } from "./core/estimate"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const plan: Plan = {
  length: "5",
  width: "4",
  height: "2.5",
  openings: "2",
  area: "69.12",
  sheetWidth: "1.2",
  sheetLength: "2.4",
  waste: "10",
  price: "12",
  ceiling: true,
}
test("includes the ceiling before waste and charges for whole sheets", () => {
  expect(estimate(plan, true, "en").result).toEqual({
    walls: "45",
    size: "1.2 × 2.4",
    waste: "10%",
    ceilingArea: "20",
    area: "63",
    target: "69.3",
    coverage: "2.88",
    count: "25",
    purchased: "72",
    cost: "300",
  })
  expect(
    estimate({ ...plan, ceiling: false, price: "" }, true, "en").result
  ).toMatchObject({ count: "17", area: "43", cost: undefined })
})
test("rounds only after waste, including exact decimal multiples", () => {
  const net = { ...plan, waste: "", height: "", openings: "invalid" }
  expect(estimate(net, false, "en").result?.count).toBe("24")
  expect(
    estimate({ ...net, area: "69.120000001" }, false, "en").result?.count
  ).toBe("25")
  expect(
    estimate({ ...net, area: "57.6", waste: "20" }, false, "en").result?.count
  ).toBe("24")
})
test("validates only applicable dimensions, keeps quantity if just the price is invalid", () => {
  const bad = {
    ...plan,
    width: "",
    length: "-1",
    height: "0",
    sheetWidth: "x",
    sheetLength: "1e2",
    openings: "-1",
    waste: "-1",
    price: "1234567890123",
  }
  expect(estimate(bad, true, "en")).toEqual({
    errors: {
      length: "positive",
      height: "positive",
      sheetWidth: "invalid",
      sheetLength: "invalid",
      openings: "nonnegative",
      waste: "nonnegative",
      price: "invalid",
    },
  })
  expect(estimate({ ...plan, price: "-5" }, true, "en")).toMatchObject({
    errors: { price: "nonnegative" },
    result: { count: "25", cost: undefined },
  })
  for (const key of [
    "width",
    "height",
    "openings",
    "sheetLength",
    "sheetWidth",
    "waste",
  ]) {
    expect(
      estimate({ ...plan, [key]: "bad" }, true, "en").result
    ).toBeUndefined()
  }
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label, { exact: false }), {
    target: { value },
  })
test("adjusts the order, copies it and recovers from excessive deductions", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  screen.getByText("18")
  edit(m.openings, "2")
  screen.getByText("17")
  fireEvent.click(screen.getByRole("checkbox"))
  edit(m.price, "12")
  edit(m.waste, "１０％")
  edit(m.sheetWidth, "01.20")
  screen.getByText("300")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Sheets to buy: 25\nSheet cost: 300")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Drywall sheet: 1.2 × 2.4 m")
  )
  expect(writeText.mock.calls[0]?.[0]).toMatch(/Waste allowance: 10%$/)
  edit(m.openings, "45")
  expect(screen.getByRole("alert").textContent).toBe(m.tooLarge)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(m.openings, "")
  screen.getByText("65 m²")
})
test("retains each unit system, accepts custom sizes and resets from net area", () => {
  render(<Calculator lang="de" messages={m} />)
  screen.getByText("49,5 m²")
  edit(m.width, "4,5")
  click("ft")
  click("4 × 12 ft")
  screen.getByText("48 ft²")
  click(m.area)
  edit(m.area, "200")
  edit(m.sheetLength, "11")
  screen.getByText("5")
  click("m")
  click(m.room)
  expect(screen.getAllByText("47,5 m²")).toHaveLength(2)
  click(m.area)
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("17")
  click(m.room)
  expect(screen.getByLabelText(m.width, { exact: false })).toHaveProperty(
    "value",
    "4,5"
  )
  click(m.clear)
  click(m.example)
  screen.getByText("18")
  click(m.area)
  screen.getByText("17")
  click("ft")
  click(m.clear)
  click(m.example)
  screen.getByText("11")
})

test("accepts local dimensions and pasted percentages without changing the estimate", () => {
  expect(estimate({ ...plan, waste: "-0%" }, true, "en").result?.waste).toBe(
    "0%"
  )
  expect(
    estimate({ ...plan, area: "๖๙.๑๒", waste: "๐%" }, false, "th").result?.count
  ).toBe("24")
  expect(
    estimate(
      {
        ...plan,
        height: "2,5",
        sheetWidth: "1,2",
        sheetLength: "2,4",
        waste: "%10",
      },
      true,
      "tr"
    ).result?.waste
  ).toBe("%10")
  expect(
    estimate({ ...plan, area: ".123456789012" }, false, "en").result?.count
  ).toBe("1")
  expect(estimate({ ...plan, waste: "10%%" }, true, "en").errors.waste).toBe(
    "invalid"
  )
})

test("offers Japanese metric boards without changing imperial sizes", () => {
  render(<Calculator lang="ja" messages={m} />)
  edit(m.openings, "2")
  screen.getByText("29")
  fireEvent.click(screen.getByRole("checkbox"))
  edit(m.price, "800")
  screen.getByText("42")
  screen.getByText("33,600")
  click("0.91 × 2.42 m")
  screen.getByText("32")
  click("ft")
  click("4 × 8 ft")
  screen.getByText("16")
})

test("accepts full-width and Thai decimal dimensions", () => {
  expect(
    estimate({ ...plan, height: "２．５" }, true, "ja").result?.count
  ).toBe("25")
  expect(estimate({ ...plan, height: "๒.๕" }, true, "th").result?.count).toBe(
    "25"
  )
})

test.each(["ar", "he"])(
  "keeps copied dimensions in reading order in %s",
  (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Calculator lang={lang} messages={m} />)
    expect(screen.getByLabelText(m.height, { exact: false })).toHaveProperty(
      "required",
      true
    )
    expect(screen.getByLabelText(m.openings, { exact: false })).toHaveProperty(
      "required",
      false
    )
    click(m.copy)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        "\u2066" +
          (1.2).toLocaleString(lang) +
          " × " +
          (2.4).toLocaleString(lang) +
          " m\u2069"
      )
    )
  }
)
