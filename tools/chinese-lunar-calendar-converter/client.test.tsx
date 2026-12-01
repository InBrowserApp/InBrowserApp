import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

test("switches conversion direction with the selected date and adjusts available leap days", () => {
  render(<Client lang="en" messages={messages} />)
  const gregorian = screen.getByLabelText<HTMLInputElement>(
    messages.gregorianDate
  )
  expect(gregorian.value).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  fireEvent.change(gregorian, { target: { value: "2025-07-25" } })
  expect(
    screen.getByRole("status", { name: messages.lunarDate }).textContent
  ).toBe("2025, Leap month 6, day 1")

  fireEvent.mouseDown(screen.getByRole("tab", { name: messages.toGregorian }), {
    button: 0,
    ctrlKey: false,
  })
  expect(
    screen.getByRole("status", { name: messages.gregorianDate }).textContent
  ).toBe("July 25, 2025")
  const year = screen.getByRole<HTMLInputElement>("textbox", {
    name: messages.year,
  })
  const month = screen.getByRole<HTMLSelectElement>("combobox", {
    name: messages.month,
  })
  const day = screen.getByRole<HTMLSelectElement>("combobox", {
    name: messages.day,
  })
  expect(year.value).toBe("2025")
  expect(month.value).toBe("-6")
  expect(within(day).getAllByRole("option")).toHaveLength(29)

  fireEvent.change(month, { target: { value: "6" } })
  expect(within(day).getAllByRole("option")).toHaveLength(30)
  fireEvent.change(day, { target: { value: "30" } })
  expect(screen.getByText("2025-07-24")).toBeTruthy()
  fireEvent.change(month, { target: { value: "-6" } })
  expect(day.value).toBe("29")
  expect(screen.getByText("2025-08-22")).toBeTruthy()

  fireEvent.change(year, { target: { value: "2200" } })
  expect(month.disabled).toBe(true)
  expect(day.disabled).toBe(true)
  expect(year.getAttribute("aria-invalid")).toBe("true")
  fireEvent.change(year, { target: { value: "2024" } })
  expect(month.value).toBe("6")
  expect(month.disabled).toBe(false)

  fireEvent.change(month, { target: { value: "1" } })
  fireEvent.change(day, { target: { value: "1" } })
  fireEvent.mouseDown(screen.getByRole("tab", { name: messages.toLunar }), {
    button: 0,
    ctrlKey: false,
  })
  expect(
    screen.getByLabelText<HTMLInputElement>(messages.gregorianDate).value
  ).toBe("2024-02-10")
})

test("keeps an out-of-range Gregorian date available to correct or replace with today", () => {
  render(<Client lang="en" messages={messages} />)
  const date = screen.getByLabelText<HTMLInputElement>(messages.gregorianDate)
  const today = date.value
  fireEvent.change(date, { target: { value: "2101-02-01" } })
  expect(date.getAttribute("aria-invalid")).toBe("true")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: messages.today }))
  expect(date.value).toBe(today)
})
