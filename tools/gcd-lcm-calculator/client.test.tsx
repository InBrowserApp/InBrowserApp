import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import GcdLcmCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const button = (name: string) => screen.getByRole("button", { name })
const field = () =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.numbers })
const enter = (value: string) =>
  fireEvent.change(field(), { target: { value } })

test("checks the example, copies the two answers independently and clears for another list", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<GcdLcmCalculator messages={m} />)
  expect(button(m.copyGcd)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(field())
  expect(field().value).toBe("12, 18, 24")
  expect(button(m.steps).getAttribute("aria-expanded")).toBe("false")
  fireEvent.click(button(m.steps))
  const steps = screen.getAllByRole("listitem")
  expect(steps[0]!.textContent).toContain("GCD(12, 18) = 6")
  expect(steps[1]!.textContent).toContain("GCD(36, 24) = 12")
  expect(steps[1]!.textContent).toContain("LCM(36, 24) = 36 ÷ 12 × 24 = 72")
  fireEvent.click(button(m.copyGcd))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  fireEvent.click(button(m.copyLcm))
  await waitFor(() =>
    expect(screen.getAllByRole("button", { name: m.copied })).toHaveLength(2)
  )
  expect(writeText.mock.calls).toEqual([["6"], ["72"]])
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(field())
  expect(field().value).toBe("")
  expect(button(m.copyLcm)).toHaveProperty("disabled", true)
  expect(screen.queryByRole("list")).toBeNull()
})

test("updates the steps, including zero, and removes stale answers on invalid input", () => {
  render(<GcdLcmCalculator messages={m} />)
  enter("12 18")
  fireEvent.click(button(m.steps))
  enter("0 0")
  expect(screen.getByRole("list").textContent).toContain("LCM(0, 0) = 0")
  expect(screen.getByRole("list").textContent).not.toContain("÷")
  fireEvent.click(button(m.steps))
  expect(screen.queryByRole("list")).toBeNull()
  enter("12 1.5 3")
  expect(field().value).toBe("12 1.5 3")
  expect(field().getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText(m.invalid.replace("{index}", "2"))).toBeTruthy()
  expect(button(m.copyGcd)).toHaveProperty("disabled", true)
  expect(screen.queryByRole("button", { name: m.steps })).toBeNull()
  enter("9".repeat(2050))
  expect(screen.getByText(m.tooLong)).toBeTruthy()
  enter("9007199254740993 2")
  expect(field().hasAttribute("aria-invalid")).toBe(false)
  expect(screen.getByText("18014398509481986")).toBeTruthy()
})

test("keeps long answers and their calculation steps reachable by keyboard", () => {
  render(<GcdLcmCalculator messages={m} />)
  enter("9".repeat(250) + " 3 6")
  const [gcd, lcm] = screen.getAllByRole("status")
  expect(gcd!.tabIndex).toBe(-1)
  expect(lcm!.tabIndex).toBe(0)
  fireEvent.click(button(m.steps))
  expect(screen.getByRole("list", { name: m.steps }).tabIndex).toBe(0)
})
