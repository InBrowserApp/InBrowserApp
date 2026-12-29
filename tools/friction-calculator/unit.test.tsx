import { expect, it } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import FrictionCalculator from "./client"
import m from "./messages/en.json"

it.each([
  ["normal", m.normal, "0.12 kN"],
  ["friction", m.kinetic, "0.03 kN"],
])(
  "keeps the %s input and output units separate when switching targets",
  (target, label, result) => {
    const page = render(<FrictionCalculator lang="en" messages={m} />)
    const select = (name: string, value: string) =>
      fireEvent.change(screen.getByRole("combobox", { name }), {
        target: { value },
      })
    const unit = m.unit.replace("{field}", label)
    select(m.solve, "coefficient")
    fireEvent.click(screen.getByRole("button", { name: m.example }))
    select(m.solve, target)
    fireEvent.change(screen.getByLabelText(m.coefficient), {
      target: { value: "0.25" },
    })
    select(unit, "kN")
    expect(screen.getByRole("status").textContent).toBe(result)
    select(m.solve, "coefficient")
    expect(
      screen.getByRole<HTMLSelectElement>("combobox", { name: unit }).value
    ).toBe("N")
    expect(screen.getByRole("status").textContent).toBe("0.25")
    select(m.solve, target)
    expect(screen.getByRole("status").textContent).toBe(result)
    page.unmount()
  }
)
