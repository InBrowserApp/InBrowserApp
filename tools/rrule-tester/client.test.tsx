import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

it("previews both examples, exposes timed offsets and clears the sample", () => {
  render(<Client messages={m} lang="en" zones={["UTC", "America/New_York"]} />)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.monthExample }))
  expect(screen.getByLabelText(m.start)).toHaveProperty(
    "value",
    "2026-01-31T09:00"
  )
  expect(screen.getAllByRole("row")).toHaveLength(7)
  fireEvent.click(screen.getByRole("button", { name: m.dstExample }))
  expect(screen.queryByLabelText(m.start)).toBeNull()
  expect(screen.getByRole("columnheader", { name: m.offset })).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(5)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByText(m.empty)).toBeTruthy()
})

it("retains an invalid rule and recovers after pasting an all-day DTSTART", () => {
  render(<Client messages={m} lang="en" zones={["UTC"]} />)
  const rule = screen.getByLabelText(m.rule)
  const submit = screen.getByRole("button", { name: m.show })
  fireEvent.change(rule, { target: { value: "FREQ=DAILY" } })
  fireEvent.click(submit)
  expect(screen.getByRole("alert").textContent).toBe(m.missingStart)
  expect(rule).toHaveProperty("value", "FREQ=DAILY")
  fireEvent.change(rule, {
    target: { value: "DTSTART;VALUE=DATE:20261231\nRRULE:FREQ=DAILY;COUNT=2" },
  })
  fireEvent.click(submit)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getAllByRole("row")).toHaveLength(3)
  expect(screen.queryByRole("columnheader", { name: m.offset })).toBeNull()
})

it("distinguishes a valid empty series from untouched input", () => {
  render(<Client messages={m} lang="en" zones={["UTC"]} />)
  fireEvent.change(screen.getByLabelText(m.rule), {
    target: {
      value:
        "DTSTART:20260102T090000Z\nRRULE:FREQ=DAILY;UNTIL=20260101T090000Z",
    },
  })
  fireEvent.click(screen.getByRole("button", { name: m.show }))
  expect(screen.getByText(m.none)).toBeTruthy()
})
