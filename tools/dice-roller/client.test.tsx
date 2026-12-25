import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { roll, types } from "./dice"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function source() {
  let next = 0
  const getRandomValues = vi.fn((bytes: Uint8Array) => bytes.fill(next++))
  vi.stubGlobal("crypto", { getRandomValues })
  return getRandomValues
}
test.each(types)(
  "each d%i face occurs equally often over a full byte cycle",
  (sides) => {
    const random = source()
    const size = Math.floor(256 / sides)
    const { values } = roll(size * sides, sides, 0)
    for (let n = 1; n <= sides; n++)
      expect(values.filter((v) => v === n)).toHaveLength(size)
    expect(roll(1, sides, 0).values).toEqual([1])
    expect(random).toHaveBeenCalledTimes(257)
  }
)
test("applies a negative modifier once and formats the calculation", () => {
  source()
  expect(roll(3, 20, -7)).toMatchObject({
    values: [1, 2, 3],
    total: -1,
    text: "3d20 − 7: 1 + 2 + 3 − 7 = -1",
  })
})
function setup() {
  const random = source()
  render(<Calculator lang="en" messages={m} />)
  return random
}
test("keeps recent rolls independent of edited settings and clears them", () => {
  setup()
  const button = screen.getByText(m.roll)
  fireEvent.click(button)
  fireEvent.click(screen.getByText("d20"))
  expect(screen.getByRole("status").textContent).toContain("1d6")
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "2" } })
  fireEvent.click(screen.getByLabelText(m.modifier + " +1"))
  fireEvent.click(button)
  expect(screen.getByRole("status").textContent).toContain("2d20 + 1")
  expect(screen.getByRole("status").querySelector("strong")?.textContent).toBe(
    "6"
  )
  for (let i = 0; i < 10; i++) fireEvent.click(button)
  expect(screen.getAllByRole("listitem")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("list")).toBeNull()
})
test("blocks invalid modifiers and allows a retry after a failed draw", () => {
  const random = setup()
  const input = screen.getByLabelText(m.modifier)
  fireEvent.change(input, { target: { value: "2.5" } })
  fireEvent.keyDown(input, { key: "Enter" })
  expect(random).not.toHaveBeenCalled()
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.change(input, { target: { value: "−3" } })
  random.mockImplementationOnce(() => {
    throw new Error("unavailable")
  })
  fireEvent.keyDown(input, { key: "Enter" })
  expect(screen.getByRole("alert").textContent).toBe(m.unavailable)
  fireEvent.keyDown(input, { key: "Enter" })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByRole("status").textContent).toContain("-2")
})

test("announces identical consecutive rolls even after the history fills", () => {
  const random = setup()
  random.mockImplementation((bytes) => bytes.fill(3))
  const button = screen.getByText(m.roll)
  for (let i = 1; i <= 12; i++) {
    fireEvent.click(button)
    expect(screen.getByRole("status").textContent).toContain("#" + i + " · 1d6")
  }
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(button)
  expect(screen.getByRole("status").textContent).toContain("#1 · 1d6")
  expect(roll(1, 6, 0).text).toBe("1d6: 4")
})
