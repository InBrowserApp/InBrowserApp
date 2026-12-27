// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
test("keeps unit-specific inputs, updates both ways and suppresses stale output", () => {
  render(<Client lang="en" messages={m} />)
  const [solve, units] = screen.getAllByRole("combobox")
  const change = (element: HTMLElement, value: string) =>
    fireEvent.change(element, { target: { value } })
  const copy = () =>
    screen.getByRole("button", { name: m.copy }) as HTMLButtonElement
  screen.getByText("45 min")
  change(screen.getByLabelText(/^Flow per emitter/), "10.5")
  screen.getByText("8.57 min")
  change(screen.getByLabelText(/^Flow per emitter/), "10000")
  screen.getByText("0.009 min")
  fireEvent.click(screen.getByText(m.reset))
  change(screen.getByLabelText(m.plants), "1.5")
  screen.getByText(m.whole)
  expect(screen.queryByText("45 min")).toBeNull()
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.reset))
  change(solve!, "water")
  screen.getByText("2 L")
  change(units!, "us")
  screen.getByText("0.5 US gal")
  change(screen.getByLabelText(m.plants), "8")
  screen.getByText("4 US gal")
  change(units!, "metric")
  screen.getByText("24 L")
  expect(copy().disabled).toBe(false)
})
