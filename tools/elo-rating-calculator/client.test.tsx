import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/elo"
afterEach(cleanup)

test("estimates both sides for three possible results", () => {
  const { result } = calculate(example, "en")
  expect(result?.expected).toEqual({ a: "75.97%", b: "24.03%" })
  expect(result?.win).toEqual({
    a: { rating: "1604.81", change: "+4.81" },
    b: { rating: "1395.19", change: "-4.81" },
  })
  expect(result?.draw.a).toEqual({ rating: "1594.81", change: "-5.19" })
  expect(result?.loss.b).toEqual({ rating: "1415.19", change: "+15.19" })
})
test("respects separate K-factors and avoids negative zero", () => {
  const { result } = calculate(
    { a: { rating: "１２００", k: "40" }, b: { rating: "1.200", k: "10" } },
    "de"
  )
  expect(result?.win.a.change).toBe("+20,00")
  expect(result?.win.b.change).toBe("-5,00")
  expect(result?.draw.b.change).toBe("0,00")
  const extreme = calculate(
    { a: { rating: "0", k: "100" }, b: { rating: "5000", k: "1" } },
    "en"
  )
  expect(extreme.result?.loss.a.change).toBe("0.00")
  expect(extreme.result?.win.b.rating).toBe("4999.00")
})
test("validates both players and treats missing fields as incomplete", () => {
  for (const value of ["1e3", "-1", "a", "1.1", "5001"])
    expect(
      calculate(
        { a: { rating: value, k: "0" }, b: { rating: "", k: "101" } },
        "en"
      ).errors
    ).toEqual({ a: { rating: true, k: true }, b: { k: true } })
  for (const key of ["a", "b"])
    for (const field of ["rating", "k"])
      expect(
        calculate({ ...example, [key]: { ...example.a, [field]: "" } }, "en")
      ).toEqual({ errors: { a: {}, b: {} } })
})
test("swaps each player's settings and removes stale comparisons", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const field = (label: string) =>
    screen.getByLabelText(label) as HTMLInputElement
  fireEvent.change(field("Player A K-factor"), { target: { value: "40" } })
  click(m.swap)
  expect(field("Player B K-factor").value).toBe("40")
  expect(field("Player B Rating").value).toBe("1600")
  fireEvent.change(field("Player B Rating"), { target: { value: "8000" } })
  expect(screen.getByRole("alert").textContent).toBe(m.ratingError)
  expect(screen.queryByText("75.97%")).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  fireEvent.change(field("Player A Rating"), { target: { value: "" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(field("Player B K-factor"), { target: { value: "-1" } })
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  click(m.reset)
  expect(screen.getByText("1604.81")).toBeTruthy()
})
