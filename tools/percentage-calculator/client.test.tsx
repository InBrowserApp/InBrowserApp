import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import PercentageCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function edit(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
}

function button(name: string) {
  return screen.getByRole<HTMLButtonElement>("button", { name })
}

test("keeps the inputs for each question and shows the matching arithmetic", () => {
  render(<PercentageCalculator lang="en" messages={m} />)
  expect(screen.getByText("25%")).toBeTruthy()
  expect(screen.getByText("18 ÷ 72 × 100")).toBeTruthy()
  edit(m.part, "1")
  edit(m.whole, "3")
  expect(screen.getByText("≈ 33.3333333333%")).toBeTruthy()
  fireEvent.click(button(m.part))
  edit(m.rate, "12.5%")
  edit(m.whole, "640")
  expect(screen.getByText("640 × 12.5 ÷ 100")).toBeTruthy()
  expect(screen.getByText("80")).toBeTruthy()
  fireEvent.click(button(m.whole))
  expect(screen.getByText("18 × 100 ÷ 25")).toBeTruthy()
  expect(screen.getByText("72")).toBeTruthy()
  fireEvent.click(button(m.percent))
  expect(screen.getByText("≈ 33.3333333333%")).toBeTruthy()
  expect(screen.getByDisplayValue("1")).toBeTruthy()
})

test("explains division by zero and accepts zero answers", () => {
  render(<PercentageCalculator lang="en" messages={m} />)
  edit(m.whole, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.zeroWhole)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.whole))
  edit(m.rate, "0%")
  expect(screen.getByRole("alert").textContent).toBe(m.zeroPercent)
  fireEvent.click(button(m.part))
  edit(m.rate, "0%")
  edit(m.whole, "0")
  expect(screen.getByText("0")).toBeTruthy()
  expect(button(m.copy).disabled).toBe(false)
})

test("clears stale results and handles incomplete and invalid entries", () => {
  render(<PercentageCalculator lang="en" messages={m} />)
  edit(m.part, "oops")
  expect(
    screen.getByRole("textbox", { name: m.part, description: m.invalid })
  ).toBeTruthy()
  expect(screen.queryByText("25%")).toBeNull()
  edit(m.part, "-")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(m.part, "-18")
  edit(m.whole, "")
  expect(button(m.copy).disabled).toBe(true)
  edit(m.whole, "abc")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  edit(m.whole, "9")
  expect(screen.getByText("-200%")).toBeTruthy()
})

test("copies the ungrouped percentage and resets feedback on changes", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<PercentageCalculator lang="en" messages={m} />)
  edit(m.part, "5,400")
  expect(screen.getByText("7,500%")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("7500%")
  edit(m.part, "123")
  expect(button(m.copy)).toBeTruthy()
})

test("leaves a long number intact for correction and recovers after editing", () => {
  render(<PercentageCalculator lang="en" messages={m} />)
  const long = "1." + "2".repeat(499)
  edit(m.part, long)
  expect(screen.getByRole("alert").textContent).toBe(
    m.tooLong.replace("{limit}", "500")
  )
  expect(screen.getByDisplayValue(long)).toBeTruthy()
  expect(button(m.copy).disabled).toBe(true)
  edit(m.part, long.slice(0, -1))
  expect(button(m.copy).disabled).toBe(false)
})

test("uses both numbers entered before hydration", () => {
  const calculator = <PercentageCalculator lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  edit(m.part, "3")
  edit(m.whole, "8")
  render(calculator, { container, hydrate: true })
  expect(screen.getByText("37.5%")).toBeTruthy()
})

test("associates each error with its field and shows identical errors once", () => {
  render(<PercentageCalculator lang="en" messages={m} />)
  edit(m.part, "1".repeat(501))
  edit(m.whole, "abc")
  expect(
    screen.getByRole("textbox", {
      name: m.part,
      description: m.tooLong.replace("{limit}", "500"),
    })
  ).toBeTruthy()
  expect(
    screen.getByRole("textbox", { name: m.whole, description: m.invalid })
  ).toBeTruthy()
  edit(m.part, "abc")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
