import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const tool = <Calculator messages={m} />
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const repeat = () =>
  fireEvent.click(screen.getByRole("checkbox", { name: m.repeat }))
const output = () =>
  screen.getAllByRole("status").map((node) => node.textContent)
test("compares ordered and unordered counts and copies precise integers", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(tool)
  expect(output()).toEqual(["120", "720"])
  repeat()
  expect(output()).toEqual(["220", "1000"])
  repeat()
  edit(m.n, "100")
  edit(m.r, "50")
  fireEvent.click(screen.getByRole("button", { name: m.copyC }))
  fireEvent.click(screen.getByRole("button", { name: m.copyP }))
  expect(writeText).toHaveBeenNthCalledWith(1, "100891344545564193334812497256")
  expect(writeText).toHaveBeenNthCalledWith(
    2,
    String(
      Array.from({ length: 50 }, (_, i) => BigInt(100 - i)).reduce(
        (a, b) => a * b
      )
    )
  )
})
test("recovers from impossible choices, empty and invalid fields", () => {
  render(tool)
  edit(m.n, "٢")
  expect(screen.getByText(m.tooMany)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copyC })).toHaveProperty(
    "disabled",
    true
  )
  repeat()
  expect(output()).toEqual(["4", "8"])
  edit(m.n, "0")
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.getByLabelText(m.n).getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByLabelText(m.r).getAttribute("aria-invalid")).toBe("false")
  edit(m.r, "0")
  expect(output()).toEqual(["1", "1"])
  edit(m.n, "")
  expect(output()).toEqual(["—", "—"])
  edit(m.n, "1001")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  edit(m.n, "５")
  edit(m.r, "1.5")
  expect(screen.getByLabelText(m.r).getAttribute("aria-invalid")).toBe("true")
  edit(m.r, "२")
  expect(output()).toEqual(["15", "25"])
})
test("retains input entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  edit(m.n, "5")
  edit(m.r, "2")
  render(tool, { container, hydrate: true })
  expect(output()).toEqual(["10", "20"])
})
