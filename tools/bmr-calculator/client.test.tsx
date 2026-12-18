import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { blank, example } from "@workspace/body-measurements"
import { calculate } from "./core/bmr"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("rounds only after applying each activity factor", () => {
  expect(calculate(example, "30", "female", "en").result).toEqual({
    resting: "1,402",
    totals: ["1,682", "1,927", "2,172", "2,418", "2,663"],
  })
  expect(calculate(example, "３０", "male", "en").result).toEqual({
    resting: "1,568",
    totals: ["1,881", "2,155", "2,430", "2,704", "2,978"],
  })
  expect(calculate(example, "30", "", "en").result).toBeUndefined()
  expect(calculate(blank, "30", "male", "en").result).toBeUndefined()
  for (const age of ["19.1", "18", "79", "4e1", "a"]) {
    const value = calculate(example, age, "male", "en")
    expect(value.ageError).toBe(true)
    expect(value.result).toBeUndefined()
  }
})
test("keeps imperial displays in range at all adult input limits", () => {
  for (const [height, weight, age] of [
    ["120", "35", "19"],
    ["230", "250", "78"],
  ] as const) {
    const { data } = calculate(
      { ...blank, height, weight },
      age,
      "female",
      "en"
    )
    const us = calculate(
      {
        ...blank,
        ...data.showHeight("ft"),
        heightUnit: "ft",
        weight: data.showWeight("lb"),
        weightUnit: "lb",
      },
      age,
      "female",
      "en"
    )
    expect(us.result).toBeDefined()
  }
  expect(
    calculate({ ...blank, height: "119", weight: "251" }, "22", "male", "en")
      .data.errors
  ).toEqual({ height: "heightError", weight: "weightError" })
})
test("loads a worked example, updates the sex coefficient and clears estimates on invalid age", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  function click(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  click(m.example)
  screen.getByText("1,402")
  fireEvent.click(screen.getByLabelText(m.male))
  screen.getByText("2,430")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("2,430"))
  )
  fireEvent.change(screen.getByLabelText(m.age), { target: { value: "18" } })
  screen.getByText(m.ageError)
  expect(screen.queryByText("2,430")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.female))
  screen.getByText(m.empty)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
})
