import { expect, it } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import FrictionCalculator from "./client"
import m from "./messages/en.json"

it("keeps the normal load in its original unit after changing a result unit", () => {
  const page = render(<FrictionCalculator lang="en" messages={m} />)
  const select = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  const load = m.unit.replace("{field}", m.normal)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  select(m.solve, "normal")
  select(load, "kN")
  expect(screen.getByRole("status").textContent).toContain("0.12")
  select(m.solve, "coefficient")
  expect(
    screen.getByRole<HTMLSelectElement>("combobox", { name: load }).value
  ).toBe("N")
  expect(screen.getByRole("status").textContent).toBe("0.25")
  page.unmount()
})
