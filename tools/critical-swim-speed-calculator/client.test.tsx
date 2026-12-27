import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("changes pool units without changing times and clears stale targets on error", () => {
  render(<Tool messages={m} lang="en" />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("1:45")
  screen.getByText("0.952 m/s")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "yd" } })
  screen.getByText("0.952 yd/s")
  const seconds = screen.getAllByLabelText(m.seconds)[1]!
  fireEvent.change(seconds, { target: { value: "20" } })
  screen.getByText(m.check)
  expect(
    screen
      .getAllByRole("textbox")
      .some((input) => input.getAttribute("aria-invalid") === "true")
  ).toBe(false)
  expect(screen.queryByText(m.targets)).toBeNull()
  fireEvent.change(seconds, { target: { value: "60" } })
  screen.getByText(m.invalid)
  expect(seconds.getAttribute("aria-invalid")).toBe("true")
  fireEvent.change(seconds, { target: { value: "10.01" } })
  screen.getByText("3:29.99")
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
  expect(
    screen
      .getAllByRole<HTMLInputElement>("textbox")
      .every((input) => !input.value)
  ).toBe(true)
})

test("keeps distance and time together in RTL summaries and clears whitespace", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.change(screen.getAllByLabelText(m.minutes)[0]!, {
    target: { value: " " },
  })
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getAllByLabelText<HTMLInputElement>(m.minutes)[0]!.value).toBe(
    ""
  )
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "yd" } })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206625 yd: 0:26.25\u2069")
  )
})
