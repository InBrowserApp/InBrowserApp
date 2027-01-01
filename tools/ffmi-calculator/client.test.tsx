import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { blank } from "@workspace/body-measurements"
import { calculate } from "./core/ffmi"
import Calculator from "./client"
import m from "./messages/en.json"
import he from "./messages/he.json"
afterEach(cleanup)

const sample = { ...blank, height: "175", weight: "75" }
test("normalizes unrounded FFMI and separates fat from fat-free mass", () => {
  expect(calculate(sample, "20%", "en").result).toEqual({
    value: "19.59",
    normalized: "19.91 kg/m²",
    ffm: "60 kg / 132.28 lb",
    fm: "15 kg / 33.07 lb",
    fmi: "4.9 kg/m²",
  })
  const tall = calculate(
    { ...sample, height: "1,8", heightUnit: "m" },
    "２０，５％",
    "de"
  ).result
  expect(tall?.normalized).toBe("18,4 kg/m²")
  expect(tall?.value).toBe("18,4")
  expect(
    calculate({ ...sample, height: "200" }, "%20", "en").result?.normalized
  ).toBe("13.74 kg/m²")
  expect(
    calculate(
      {
        ...sample,
        height: "5",
        heightUnit: "ft",
        inches: "8.5",
        weight: "150",
        weightUnit: "lb",
      },
      "٪٢٠",
      "ar"
    ).result?.value
  ).toBe((17.98).toLocaleString("ar"))
  expect(
    calculate({ ...sample, weight: "10" }, "0.01", "en").result?.fm
  ).toContain("0.001 kg")
})
test("rejects invalid measurements and percentages", () => {
  for (const text of ["0", "100", "-1", "%", "2.345", "20%%", "1e1"]) {
    const state = calculate(sample, text, "en")
    expect(state.percentError).toBe(true)
    expect(state.result).toBeUndefined()
  }
  expect(
    calculate({ ...sample, height: "301" }, "20", "en").result
  ).toBeUndefined()
})
test("loads the example, removes stale results and clears all measurements", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  fireEvent.click(button(m.example))
  expect(screen.getByText("19.91 kg/m²")).toBeTruthy()
  const percent = screen.getByLabelText(m.percent)
  fireEvent.change(percent, { target: { value: "100" } })
  expect(screen.getByRole("alert").textContent).toBe(m.percentError)
  expect(screen.queryByText("19.91 kg/m²")).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  fireEvent.change(screen.getByLabelText(/Height \(cm/), {
    target: { value: "220" },
  })
  fireEvent.change(percent, { target: { value: "90" } })
  expect(screen.getByText(m.outside)).toBeTruthy()
  expect(screen.getByText("1.55")).toBeTruthy()
  fireEvent.change(percent, { target: { value: "10" } })
  expect(button(m.copy).hasAttribute("disabled")).toBe(false)
  fireEvent.click(button(m.clear))
  expect((percent as HTMLInputElement).value).toBe("")
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("keeps the Hebrew example readable with left-to-right quantities", () => {
  render(<Calculator lang="he" messages={he} />)
  fireEvent.click(screen.getByRole("button", { name: he.example }))
  expect(screen.getByText("60 kg / 132.28 lb").dir).toBe("ltr")
})
