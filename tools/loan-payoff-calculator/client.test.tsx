import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

test("switches between the comparison, infeasible and single plans, and clears errors", () => {
  render(<Calculator lang="en" messages={m} />)
  screen.getByText("257.44")
  const edit = (key: "payment" | "extra", value: string) =>
    fireEvent.change(screen.getByLabelText(m[key]), { target: { value } })
  edit("payment", "50")
  screen.getByText(m.tooSmall.replace("{amount}", "50.00"))
  screen.getByText(m.faster)
  edit("extra", "0.01")
  screen.getByText(m.tooSmall.replace("{amount}", "50.00"))
  screen.getByText(m.tooLong)
  expect(
    (screen.getByRole("button", { name: m.copy }) as HTMLButtonElement).disabled
  ).toBe(true)
  edit("extra", "0")
  expect(screen.queryByRole("table")).toBeNull()
  edit("payment", "300")
  screen.getByText(m.addExtra)
  edit("extra", "-1")
  screen.getByText(m.amountError)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.balance))
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByText("257.44")
})
