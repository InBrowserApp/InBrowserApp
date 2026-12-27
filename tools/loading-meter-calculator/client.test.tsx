import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, format, initial } from "./core/loading"
import m from "./messages/en.json"
afterEach(cleanup)

test("counts partial stacks separately and sums unrounded footprints", () => {
  const { groups, total } = calculate(
    [
      { ...initial, quantity: "5", stack: "2" },
      { ...initial, width: "100", quantity: "2" },
    ],
    "240",
    "en"
  )
  expect(groups.map((g) => g.ldm?.toString())).toEqual(["1.2", "1"])
  expect(total?.count.toString()).toBe("7")
  expect(total?.positions.toString()).toBe("5")
  expect(total?.area.toString()).toBe("5.28")
  expect(total?.total.toString()).toBe("2.2")
  const thirds = calculate([initial, initial, initial], "288", "en")
  expect(format(thirds.groups[0]!.ldm!, "en")).toBe("≈ 0.333333")
  expect(format(thirds.total!.total, "en")).toBe("1")
})
test("accepts local decimals and digits, including very small dimensions", () => {
  const result = calculate([{ ...initial, length: "120,5" }], "241", "de")
  expect(format(result.total!.total, "de")).toBe("0,4")
  expect(
    calculate(
      [{ ...initial, quantity: "٥", stack: "٢" }],
      "٢٤٠",
      "ar"
    ).total?.positions.toString()
  ).toBe("3")
  expect(
    format(
      calculate([{ ...initial, width: "0.00001" }], "240", "en").total!.total,
      "en"
    )
  ).toBe("5E-8")
})
test("rejects bad dimensions, fractions of pallets and missing values", () => {
  const { groups, total } = calculate(
    [initial, { length: "0", width: "1e3", quantity: "1.1", stack: "-2" }],
    "240",
    "en"
  )
  expect(groups[1]!.errors).toEqual(["length", "width", "quantity", "stack"])
  expect(total).toBeUndefined()
  expect(
    calculate([{ ...initial, width: "1000000000000" }], "240", "en").total
  ).toBeUndefined()
  expect(calculate([initial], "oops", "en").invalidWidth).toBe(true)
  expect(calculate([initial], "", "en").invalidWidth).toBe(false)
})
test("edits a mixed load, removes an incomplete group, then resets", () => {
  render(<Client lang="en" messages={m} />)
  const status = screen.getByRole("status")
  const read = () => within(status).getByText(/LDM/).textContent
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  expect(read()).toBe("0.4 LDM")
  edit(3, "5")
  edit(4, "2")
  fireEvent.click(screen.getByText(m.add))
  fireEvent.click(screen.getAllByRole("button", { name: /Industrial/ })[1]!)
  edit(7, "2")
  expect(read()).toBe("2.2 LDM")
  edit(8, "")
  expect(screen.getByText(m.incomplete)).toBeDefined()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  edit(8, "0")
  expect(screen.getByText(m.invalid)).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: "Remove group 2" }))
  expect(read()).toBe("1.2 LDM")
  edit(0, "180")
  expect(read()).toBe("1.6 LDM")
  fireEvent.click(screen.getByText(m.reset))
  expect(read()).toBe("0.4 LDM")
})
