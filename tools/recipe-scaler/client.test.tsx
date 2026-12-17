import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import RecipeScaler from "./client"
import { quantity, scale } from "./core/scale"
import m from "./messages/en.json"

afterEach(cleanup)
const convert = (text: string, lang = "en") =>
  scale(text, quantity("4", lang)!, quantity("6", lang)!, lang)
test("scales decimal and mixed quantities without rounding or changing package sizes", () => {
  expect(
    convert(
      "1½ cups milk\n\n2 cans (400 g each) tomatoes\r\n⅓ tsp salt\n0.1 g sugar"
    )
  ).toEqual({
    factor: "1 1/2",
    rows: [
      { amount: "2 1/4", ingredient: "cups milk" },
      { amount: "3", ingredient: "cans (400 g each) tomatoes" },
      { amount: "1/2", ingredient: "tsp salt" },
      { amount: "3/20", ingredient: "g sugar" },
    ],
  })
  expect(convert("0,5 kg Mehl", "de").rows?.[0]?.amount).toBe("3/4")
  expect(convert("１ １／２ 杯牛奶", "zh-CN").rows?.[0]?.amount).toBe("2 1/4")
  expect(convert("١ ١/٢ كوب", "ar").rows?.[0]?.amount).toBe("2 1/4")
  expect(convert("9007199254740993 g").rows?.[0]?.amount).toBe(
    "13510798882111489 1/2"
  )
})
test("rejects unsupported amounts and reports the original line number", () => {
  for (const line of [
    "2–3 cups",
    "2 - 3 cups",
    "1 to 2 cups",
    "1 000 g",
    "1 2/2 cups",
    "0 g",
    "1/0 g",
    "salt",
    "1",
    "-1/-2 cups",
    "1/4cup milk",
  ]) {
    expect(convert("1 cup\n\n" + line)).toEqual({ error: "line", line: 3 })
  }
  for (const input of [
    "1 g\n".repeat(101),
    "1".repeat(31) + " g",
    "1 " + "x".repeat(9999),
  ])
    expect(convert(input)).toEqual({ error: "limit" })
})
test("updates the list, hides stale quantities and restores the example", () => {
  render(<RecipeScaler lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("2 1/4")).toBeTruthy()
  change(m.from, "3")
  expect(screen.getByText("400")).toBeTruthy()
  change(m.to, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.servings)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  change(m.to, "1".repeat(31))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.to, "6")
  change(m.ingredients, "1 cup\nSalt")
  expect(screen.getByRole("alert").textContent).toBe(
    m.line.replace("{line}", "2")
  )
  change(m.ingredients, "1 g\n".repeat(101))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(screen.getByText("300")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
})
