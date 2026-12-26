// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("editing a new source updates every other value and clear restores focus", () => {
  render(<Client lang="en" messages={m} />)
  const field = (name: string) =>
    screen.getByLabelText(name) as HTMLInputElement
  expect(field(m.rms).value).toBe("1.228292")
  fireEvent.click(screen.getByText("−10 dBV"))
  expect(field(m.rms).value).toBe("0.3162278")
  fireEvent.change(field(m.pp), { target: { value: "2" } })
  expect(field(m.peak).value).toBe("1")
  fireEvent.change(field(m.rms), { target: { value: "0" } })
  screen.getByRole("alert")
  expect(field("dBV").value).toBe("")
  fireEvent.click(screen.getByText(m.clear))
  expect(field(m.rms).value).toBe("")
  expect(document.activeElement).toBe(field("dBu"))
})

test("rounded readings remain usable in all fields at extreme levels", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const fields = Array.from(container.querySelectorAll("input"))
  for (const [index, value] of [
    [0, "-300"],
    [1, "300"],
    [2, "1e300"],
  ] as const) {
    fireEvent.change(fields[index]!, { target: { value } })
    const readings = fields.map((f) => f.value)
    fields.forEach((field, i) => {
      fireEvent.change(field, { target: { value: "" } })
      fireEvent.change(field, { target: { value: readings[i] } })
      expect(Number(fields[2]!.value) / Number(readings[2])).toBeCloseTo(1, 4)
    })
  }
})
