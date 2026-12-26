// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("switches units without changing the estimate, handles errors and resets", () => {
  render(<Client lang="en" messages={m} />)
  const initial = screen.getByRole("status").textContent
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.temperature, "°F")
  screen.getByDisplayValue("68")
  screen.getByDisplayValue("212")
  expect(screen.getByRole("status").textContent).toBe(initial)
  fireEvent.change(screen.getByDisplayValue("212"), { target: { value: "60" } })
  screen.getByText(m.order)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByRole("status").textContent).toBe(initial)
})

test("rounds the full duration before displaying seconds or carrying into hours", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(container.querySelector('input[name="' + name + '"]')!, {
      target: { value },
    })
  edit("start", "0")
  edit("target", "90")
  edit("efficiency", "100")
  edit("power", "104.61")
  screen.getByText("1 hr")
  edit("volume", "0.0001")
  screen.getByText("< 1 sec")
})
