import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

const openTab = (name: string) =>
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
const change = (input: HTMLElement, value: string) =>
  fireEvent.change(input, { target: { value } })

test("carries the week-year across modes and recovers from a nonexistent week 53", () => {
  render(<Client lang="en" messages={messages} />)
  const date = screen.getByLabelText<HTMLInputElement>(messages.date)
  const status = () => screen.getByRole("status", { name: messages.isoWeek })
  change(date, "2027-01-01")
  expect(status().textContent).toContain("2026-W53")
  expect(status().textContent).toContain("December 28, 2026")
  expect(status().textContent).toContain("January 3, 2027")
  openTab(messages.weekToDates)
  const year = screen.getByRole<HTMLInputElement>("textbox", {
    name: messages.weekYear,
  })
  const week = screen.getByRole<HTMLInputElement>("textbox", {
    name: messages.week,
  })
  expect(year.value).toBe("2026")
  expect(week.value).toBe("53")

  change(year, "10000")
  expect(year.getAttribute("aria-invalid")).toBe("true")
  change(year, "2027")
  expect(week.getAttribute("aria-invalid")).toBe("true")
  expect(
    screen.getByText(messages.weekLimit.replace("{max}", "52"))
  ).toBeTruthy()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)

  openTab(messages.dateToWeek)
  openTab(messages.weekToDates)
  const retainedYear = screen.getByRole<HTMLInputElement>("textbox", {
    name: messages.weekYear,
  })
  const retainedWeek = screen.getByRole<HTMLInputElement>("textbox", {
    name: messages.week,
  })
  expect(retainedYear.value).toBe("2027")
  expect(retainedWeek.value).toBe("53")

  change(retainedWeek, "1")
  expect(status().textContent).toContain("2027-W01")
  openTab(messages.dateToWeek)
  expect(screen.getByLabelText<HTMLInputElement>(messages.date).value).toBe(
    "2027-01-04"
  )
})

test("keeps the selected day when switching back to the same week", () => {
  render(<Client lang="en" messages={messages} />)
  const date = screen.getByLabelText<HTMLInputElement>(messages.date)
  const today = date.value
  change(date, "2027-01-01")
  openTab(messages.weekToDates)
  openTab(messages.dateToWeek)
  expect(screen.getByLabelText<HTMLInputElement>(messages.date).value).toBe(
    "2027-01-01"
  )
  fireEvent.click(screen.getByRole("button", { name: messages.today }))
  expect(screen.getByLabelText<HTMLInputElement>(messages.date).value).toBe(
    today
  )
})
