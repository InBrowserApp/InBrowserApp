// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { test, expect } from "vitest"
import Client from "./client"
import m from "./messages/de.json"
test("changes label format, remembers unit-specific entries and resets the current example", () => {
  const { container } = render(<Client lang="de" messages={m} />)
  const [units, method] = screen.getAllByRole("combobox")
  const change = (el: Element, value: string) =>
    fireEvent.change(el, { target: { value } })
  const bag = container.querySelector('[name="bag"]')!
  change(bag, "0")
  screen.getByRole("alert")
  expect(screen.queryByRole("status")).toBeNull()
  change(units!, "us")
  change(method!, "coverage")
  screen.getByText("2,4 lb")
  change(units!, "metric")
  screen.getByRole("alert")
  fireEvent.click(screen.getByText(m.reset))
  screen.getByRole("status")
})
