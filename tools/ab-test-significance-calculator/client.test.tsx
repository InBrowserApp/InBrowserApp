import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("updates the verdict and clears stale results including copy", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  const set = (i: number, value: string) =>
    fireEvent.change(inputs[i]!, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const verdict = () => screen.getByRole("status").textContent
  expect(verdict()).toBe(m.uncertain)
  set(3, "900")
  expect(verdict()).toBe(m.higher)
  expect(screen.getByText("< 0.0001")).toBeTruthy()
  set(3, "20")
  expect(verdict()).toBe(m.lower)
  set(1, "0")
  expect(verdict()).toBe(m.sparse)
  expect(screen.getByText(m.undefinedLift)).toBeTruthy()
  expect(screen.queryByText(m.z)).toBeNull()
  set(1, "1001")
  expect(screen.getByRole("alert").textContent).toBe(m.excess)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(inputs[0])
  click(m.example)
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("0.152918"))
})
test("does not round across the significance threshold", () => {
  render(<Calculator lang="en" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  ;["11404", "5628", "11404", "5776"].forEach((value, i) =>
    fireEvent.change(inputs[i]!, { target: { value } })
  )
  expect(screen.getByText("< 0.05")).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe(m.higher)
})
