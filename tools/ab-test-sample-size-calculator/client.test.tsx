import { afterEach, it, expect } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("updates the plan, removes optional days and recovers from mistakes", () => {
  render(<Client lang="en" messages={m} />)
  const enter = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("3,841")).toBeTruthy()
  fireEvent.click(screen.getByText("90%"))
  expect(screen.getByText("5,142")).toBeTruthy()
  fireEvent.click(screen.getByText("90%"))
  expect(screen.getByText("5,142")).toBeTruthy()
  enter(m.traffic, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.trafficError)
  enter(m.traffic, "")
  expect(screen.queryByText(m.days)).toBeNull()
  enter(m.target, "10")
  expect(screen.getByRole("alert").textContent).toBe(m.equal)
  expect(screen.queryByText(m.copy)).toBeNull()
  enter(m.target, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  enter(m.target, "99")
  expect(screen.getByText(m.sparse)).toBeTruthy()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("3,841")).toBeTruthy()
})
it("supports right-to-left plans", () => {
  render(<Client lang="he" messages={m} />)
  expect(screen.getByText("3,841").getAttribute("dir")).toBe("ltr")
})
