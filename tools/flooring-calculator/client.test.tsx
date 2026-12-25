import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { estimate } from "./estimate"
import m from "./messages/en.json"
afterEach(cleanup)
const plan = {
  rooms: [{ id: 0, length: "5", width: "4" }],
  net: "0.14",
  coverage: "2.4",
  waste: "10",
  price: "35",
}

test("charges for whole boxes and separates excess from cutting waste", () => {
  expect(estimate(plan, true, "en").result).toEqual({
    net: "20",
    target: "22",
    boxes: "10",
    purchased: "24",
    surplus: "2",
    cost: "350",
  })
})
test("rounds only after combining rooms, ignoring the inactive area", () => {
  const rooms = [0, 1].map((id) => ({ id, length: "2", width: "0,5" }))
  expect(
    estimate({ ...plan, rooms, coverage: "2,2", price: "" }, true, "de").result
  ).toMatchObject({ boxes: "1", target: "2,2", surplus: "0", cost: undefined })
})
test("uses the exact decimal boundary even with a fractional allowance", () => {
  const values = { ...plan, coverage: "0.01", waste: "" }
  expect(estimate(values, false, "en").result?.boxes).toBe("14")
  expect(
    estimate({ ...values, waste: "0.000001" }, false, "en").result?.boxes
  ).toBe("15")
})
test("rejects bad fields and keeps a usable quantity when only price is wrong", () => {
  expect(
    estimate(
      { ...plan, coverage: "0", waste: "101", price: "1e2", net: "-1" },
      false,
      "en"
    ).errors
  ).toEqual({
    coverage: "positive",
    waste: "percent",
    price: "invalid",
    net: "positive",
  })
  expect(
    estimate({ ...plan, price: "1234567890123" }, true, "en").result?.boxes
  ).toBe("10")
})
test("hides stale estimates while adding a room and recovers after removal", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.add))
  expect(screen.queryByText(m.copy)).toBeNull()
  const fields = screen.getAllByRole("textbox")
  fireEvent.change(fields[2]!, { target: { value: "2" } })
  fireEvent.change(fields[3]!, { target: { value: "3" } })
  expect(screen.getByText("420")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.remove + " 1"))
  expect(screen.getByText("105")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("350")).toBeTruthy()
})
