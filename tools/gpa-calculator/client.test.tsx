import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate } from "./core/gpa"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("includes F credits and combines points before rounding", () => {
  const courses = [
    { grade: "A+", credits: "1" },
    { grade: "F", credits: "2" },
  ] as const
  expect(
    calculate(courses, { gpa: "2.98", credits: "1" }, "en").result
  ).toEqual({ semester: "1.33", cumulative: "1.75", total: "3", points: "4" })
  expect(
    calculate(courses, { gpa: "0", credits: "5" }, "en").result?.cumulative
  ).toBe("0.50")
  expect(
    calculate(
      [{ grade: "D-", credits: "1,25" }],
      { gpa: "3,1234", credits: "2" },
      "de"
    ).result
  ).toMatchObject({ points: "0,875", semester: "0,70", cumulative: "2,19" })
})
test("rejects invalid credit or GPA values without suppressing valid semester grades", () => {
  for (const credits of ["0", "-1", "1.001", "abc", "1e3", "11111111111"]) {
    const { errors, result } = calculate(
      [{ grade: "A", credits }],
      { credits, gpa: "" },
      "en"
    )
    expect(result).toBeNull()
    expect(errors).toMatchObject({ rows: [true], priorCredits: true })
  }
  for (const gpa of ["4.1", "-1", "1.12345"]) {
    const { errors, result } = calculate(
      [{ grade: "C", credits: "2" }],
      { gpa, credits: "3" },
      "en"
    )
    expect(errors.priorGpa).toBe(true)
    expect(result?.semester).toBe("2.00")
    expect(result?.cumulative).toBeUndefined()
  }
})
test("edits courses, recovers from errors, copies a cumulative result and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("3.47")).toBeTruthy()
  change(m.priorCredits, "30")
  expect(screen.getByText(m.pair)).toBeTruthy()
  change(m.priorGpa, "5")
  expect(screen.getByText(m.gpaError)).toBeTruthy()
  change(m.priorGpa, "3.2")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    "Semester GPA: 3.47\nCumulative GPA: 3.26\nSemester credits: 9\nTotal grade points: 31.2"
  )
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText("Grade 4"))
  )
  change("Grade 4", "F")
  change("Credits 4", "0")
  expect(screen.getByText(m.creditError)).toBeTruthy()
  change("Credits 4", "1")
  expect(screen.getByText("3.12")).toBeTruthy()
  click("Remove course 4")
  click("Remove course 2")
  expect(screen.getByText("3.60")).toBeTruthy()
  change(m.priorCredits, "0")
  expect(screen.getByText(m.creditError)).toBeTruthy()
  click(m.clear)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change("Grade 1", "F")
  click(m.clear)
  click(m.example)
  expect(screen.getByText("3.47")).toBeTruthy()
})
