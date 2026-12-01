import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import SignificantFiguresCalculator from "./client"
import messages from "./messages/en.json"
import german from "./messages/de.json"

afterEach(cleanup)

describe("Significant Figures Calculator", () => {
  it("counts and rounds as the number, target, and rule change", () => {
    render(<SignificantFiguresCalculator lang="en" messages={messages} />)
    const result = within(screen.getByRole("region", { name: messages.count }))
    const number = screen.getByLabelText(messages.number, { exact: true })
    const target = screen.getByLabelText(messages.target)
    expect(result.getByText("5")).toBeTruthy()
    expect(result.getByText("0.00456")).toBeTruthy()

    fireEvent.change(number, { target: { value: "-1.25" } })
    fireEvent.change(target, { target: { value: "2" } })
    expect(result.getByText("-1.3")).toBeTruthy()
    fireEvent.change(screen.getByLabelText(messages.rounding), {
      target: { value: "halfEven" },
    })
    expect(result.getByText("-1.2")).toBeTruthy()
    fireEvent.change(target, { target: { value: "" } })
    expect(result.queryByText(messages.rounded)).toBeNull()
    expect(result.getByText("3")).toBeTruthy()
  })

  it("validates fields independently and restores the example", () => {
    render(<SignificantFiguresCalculator lang="en" messages={messages} />)
    const number = screen.getByLabelText(messages.number, { exact: true })
    const target = screen.getByLabelText(messages.target)
    fireEvent.change(target, { target: { value: "1.0000000000000000001" } })
    fireEvent.blur(target)
    expect(screen.getByText(messages.invalidTarget)).toBeTruthy()
    fireEvent.change(number, { target: { value: "no number" } })
    fireEvent.blur(number)
    expect(screen.getByText(messages.invalidNumber)).toBeTruthy()
    expect(screen.getByText(messages.empty)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(screen.queryByText(messages.invalidNumber)).toBeNull()
    expect(screen.queryByText(messages.invalidTarget)).toBeNull()
    expect(screen.getByText("0.00456")).toBeTruthy()
  })

  it("uses the local decimal separator without losing a written zero", () => {
    render(<SignificantFiguresCalculator lang="de" messages={german} />)
    expect(screen.getByDisplayValue("0,0045600")).toBeTruthy()
    const result = within(screen.getByRole("region", { name: german.count }))
    expect(result.getByText("0,00456")).toBeTruthy()
    expect(result.getByText("4,56e-3")).toBeTruthy()
  })
})
