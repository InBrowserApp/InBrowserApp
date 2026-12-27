import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

it("replaces stale results with actionable errors and recovers on edit", () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  const input = screen.getByLabelText(m.input)
  const enter = (value: string) =>
    fireEvent.change(input, { target: { value } })
  expect(screen.getByText("0.046875")).toBeTruthy()
  enter("1 2\n3\t")
  expect(screen.getByText(m.invalid.replace("{row}", "2"))).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  enter("1 1")
  expect(screen.getByText(m.zero)).toBeTruthy()
  enter("1 0\n0 1")
  expect(screen.getByText("1")).toBeTruthy()
  enter("0 1\n".repeat(51))
  expect(screen.getByText(m.approx)).toBeTruthy()
  expect(screen.getByText("< 0.0000000001")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
})

it("shows both rank sums in a right-to-left locale", () => {
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByText("1.5")).toHaveLength(2)
  expect(screen.getByText("26.5").getAttribute("dir")).toBe("ltr")
})

it("preserves half ranks in eight-digit sums", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.input), {
    target: { value: "0 -1\n0 1\n" + "0 2\n".repeat(4998) },
  })
  expect(screen.getByText("12,502,498.5")).toBeTruthy()
})
