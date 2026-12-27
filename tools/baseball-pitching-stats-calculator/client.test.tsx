import { render, cleanup, screen, fireEvent } from "@testing-library/react"
import { test, afterEach, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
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
  screen.getByText(m.badIP)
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
