// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

test("clears the optional ratio, validates churn and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  screen.getByText("4 : 1")
  change(m.cac, "0")
  screen.getByText(m.positive)
  screen.getByText("800.00")
  expect(screen.queryByText(m.ratio)).toBeNull()
  change(m.cac, "")
  expect(screen.queryByText(m.ratio)).toBeNull()
  screen.getByText("800.00")
  change(m.churn, "0")
  screen.getByRole("alert")
  expect(screen.queryByText("800.00")).toBeNull()
  change(m.churn, "")
  screen.getByText(m.missing)
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("4 : 1")
})
