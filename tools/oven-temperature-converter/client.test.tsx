import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("links all four scales, including fractional gas marks and chart selection", () => {
  render(<Client messages={m} />)
  const controls = screen.getAllByRole("combobox") as HTMLSelectElement[]
  const check = (...expected: string[]) => {
    expect(controls.map((c) => c.value)).toEqual(expected)
    expect(
      [...document.querySelectorAll("tr[aria-current=true] td")].map(
        (c) => c.textContent
      )
    ).toEqual(expected)
  }
  check("350", "180", "160", "4")
  fireEvent.change(controls[3]!, { target: { value: "¼" } })
  check("225", "110", "90", "¼")
  fireEvent.change(controls[0]!, { target: { value: "250" } })
  check("250", "120", "100", "½")
  fireEvent.change(controls[1]!, { target: { value: "240" } })
  check("475", "240", "220", "9")
  fireEvent.change(controls[2]!, { target: { value: "180" } })
  check("400", "200", "180", "6")
})
test("copies only the current set of labelled settings", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} />)
  fireEvent.change(screen.getByLabelText(m.gas), { target: { value: "7" } })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "Conventional oven (°F): 425\nConventional oven (°C): 220\nFan oven (°C): 200\nUK Gas Mark: 7"
  )
})
