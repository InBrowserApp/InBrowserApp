import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import CollisionCalculator from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

it("loads a usable custom coefficient in decimal-comma locales", () => {
  render(<CollisionCalculator lang="de" messages={messages} />)
  const mode = screen.getByRole("combobox")
  function checkCustom() {
    fireEvent.change(mode, { target: { value: "custom" } })
    expect(screen.getByLabelText(messages.e)).toHaveProperty("value", "0,5")
    expect(screen.getByText("2,25 J")).toBeTruthy()
  }
  checkCustom()
  fireEvent.click(screen.getByText(messages.clear))
  fireEvent.click(screen.getByText(messages.example))
  checkCustom()
})
