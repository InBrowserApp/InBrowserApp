import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import AspectRatioCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function input(name: string) {
  return screen.getByRole<HTMLInputElement>("textbox", { name })
}

function edit(name: string, value: string) {
  fireEvent.change(input(name), { target: { value } })
}

test("preserves the last edited side through presets, rounding and swaps", () => {
  render(<AspectRatioCalculator lang="en" messages={m} />)
  expect(screen.getByText("1280 × 720 px")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "16:9" }))
  expect(input(m.width).value).toBe("1920")
  expect(input(m.height).value).toBe("1080")
  edit(m.newWidth, "1000")
  expect(input(m.newHeight).value).toBe("563")
  expect(screen.getByText(m.rounded).getAttribute("role")).toBe("status")
  fireEvent.click(screen.getByRole("button", { name: "1:1" }))
  expect(input(m.newHeight).value).toBe("1000")
  expect(screen.queryByText(m.rounded)).toBeNull()
  edit(m.newHeight, "900")
  fireEvent.click(screen.getByRole("button", { name: "16:9" }))
  expect(input(m.newWidth).value).toBe("1600")
  fireEvent.click(screen.getByRole("button", { name: m.swap }))
  expect(input(m.width).value).toBe("9")
  expect(input(m.height).value).toBe("16")
  expect(input(m.newHeight).value).toBe("900")
  expect(input(m.newWidth).value).toBe("506")
  fireEvent.click(screen.getByRole("button", { name: m.swap }))
  expect(input(m.newWidth).value).toBe("1600")
})

test("hides stale results and allows correction without losing the fixed side", () => {
  render(<AspectRatioCalculator lang="en" messages={m} />)
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  edit(m.width, "")
  expect(screen.queryByText(m.invalid)).toBeNull()
  expect(input(m.newHeight).value).toBe("")
  expect(input(m.newWidth).value).toBe("1280")
  expect(copy().disabled).toBe(true)
  edit(m.width, "-2")
  expect(input(m.width).getAttribute("aria-invalid")).toBe("true")
  edit(m.width, "800")
  edit(m.height, "0")
  expect(input(m.height).getAttribute("aria-invalid")).toBe("true")
  edit(m.height, "600")
  expect(input(m.newHeight).value).toBe("960")
  expect(copy().disabled).toBe(false)
  edit(m.newHeight, "2.5")
  expect(input(m.newHeight).getAttribute("aria-invalid")).toBe("true")
  expect(input(m.newWidth).value).toBe("")
  expect(copy().disabled).toBe(true)
  edit(m.newHeight, "")
  expect(screen.queryByText(m.invalid)).toBeNull()
  edit(m.newHeight, "300")
  expect(input(m.newWidth).value).toBe("400")
  expect(copy().disabled).toBe(false)
})
