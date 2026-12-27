import { render, cleanup, screen, fireEvent } from "@testing-library/react"
import { test, afterEach, expect, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("loads and clears a line, changes the ERA basis, and removes stale results", () => {
  render(<Client lang="en" messages={m} />)
  const ip = screen.getByRole("textbox", { name: /IP/ })
  const fill = (field: HTMLElement, value: string) =>
    fireEvent.change(field, { target: { value } })
  const copy = () =>
    screen.getByRole("button", { name: m.copy }) as HTMLButtonElement
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("1.059")
  expect(copy().disabled).toBe(false)
  fill(screen.getByRole("combobox"), "7")
  screen.getByText("2.47")
  fill(ip, "5.3")
  const er = screen.getByRole("textbox", { name: /ER/ })
  fill(er, "1.5")
  expect(
    document.getElementById(ip.getAttribute("aria-describedby")!)!.textContent
  ).toBe(m.badIP)
  expect(
    document.getElementById(er.getAttribute("aria-describedby")!)!.textContent
  ).toBe(m.badCount)
  fill(er, "2")
  expect(screen.queryByText("1.059")).toBeNull()
  expect(copy().disabled).toBe(true)
  fill(ip, ".1")
  fill(screen.getByRole("textbox", { name: /BB/ }), "0")
  screen.getByText(m.zeroWalks)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.missing)
  fill(ip, "6")
  expect(copy().disabled).toBe(true)
  fill(screen.getByRole("textbox", { name: /K\)/ }), "3")
  screen.getByText("4.50")
  expect(copy().disabled).toBe(false)
})

test("copies a zero strikeout ratio without requiring an out or inventing per-inning rates", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const [ip, , , bb, k] = screen.getAllByRole("textbox")
  fireEvent.change(bb!, { target: { value: "2" } })
  fireEvent.change(k!, { target: { value: "0" } })
  screen.getByText("0.00")
  fireEvent.change(ip!, { target: { value: "0.0" } })
  screen.getByText(m.noOuts)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("IP 0.0 · BB 2 · K 0\nK/BB 0.00")
})
