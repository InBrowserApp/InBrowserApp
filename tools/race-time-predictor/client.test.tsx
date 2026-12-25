import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import RaceTimePredictor from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
test("changes source distance and recovers from invalid and empty inputs without stale results", () => {
  render(<RaceTimePredictor messages={m} />)
  expect(screen.getByText("0:52:07")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.distance), {
    target: { value: "10" },
  })
  expect(screen.getByText(m.actual).parentElement?.textContent).toContain(m.ten)
  fireEvent.change(screen.getByLabelText(m.pace), { target: { value: "mi" } })
  expect(screen.getByText("4:01")).toBeTruthy()
  const minutes = screen.getByLabelText(m.minutes)
  fireEvent.change(minutes, { target: { value: "-1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.change(minutes, { target: { value: "" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(minutes, { target: { value: "50" } })
  expect(screen.getByText("0:50:00")).toBeTruthy()
})
