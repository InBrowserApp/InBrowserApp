// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
test("updates the displayed score, boundary notice and required total", () => {
  render(<Client lang="en" messages={m} />)
  const [formula, unit, method] = screen.getAllByRole("combobox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  screen.getByText("405.05")
  change(method!, "lifts")
  change(screen.getByLabelText(/^Squat/), "0")
  screen.getByText(m.invalid)
  expect(screen.queryByText("405.05")).toBeNull()
  change(method!, "target")
  screen.getByText("592.52 kg")
  change(formula!, "women")
  change(unit!, "lb")
  screen.getByText("945.35 lb")
  change(screen.getByLabelText(/^Bodyweight/), "500")
  screen.getByText(m.adjusted.replace("{weight}", "150 kg"))
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("945.35 lb")
})
