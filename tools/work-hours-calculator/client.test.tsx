import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import WorkHoursCalculator from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

test("loads an overnight example, exports the completed days, and clears the week", async () => {
  render(<WorkHoursCalculator lang="en" messages={messages} />)
  const download = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.download,
  })
  expect(download.disabled).toBe(true)

  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByText(messages.nextDay)).toBeTruthy()
  expect(screen.getByRole("status").textContent).toContain("39:30")
  expect(screen.getByRole("status").textContent).toContain("39.50")

  fireEvent.click(download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("timesheet.csv")
  expect(blob.type).toContain("text/csv")
  const csv = await blob.text()
  expect(csv).toContain("Monday,09:00,17:30,30,8.00")
  expect(csv).toContain("Friday,22:00,06:00,30,7.50")
  expect(csv).toContain("Weekly total,,,,39.50")
  expect(csv).not.toContain("Sunday")

  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(screen.getByRole("status").textContent).toContain("0:00")
  expect(download.disabled).toBe(true)
})

test("keeps shift inputs when a time or break needs correcting", () => {
  render(<WorkHoursCalculator lang="en" messages={messages} />)
  const change = (input: HTMLElement, value: string) =>
    fireEvent.change(input, { target: { value } })
  const start = screen.getByLabelText<HTMLInputElement>("Monday Start time")
  const end = screen.getByLabelText<HTMLInputElement>("Monday End time")
  const breakInput = screen.getByLabelText<HTMLInputElement>(
    "Monday Unpaid break (min)"
  )
  const download = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.download,
  })

  change(start, "08:00")
  expect(end.getAttribute("aria-invalid")).toBe("true")
  expect(download.disabled).toBe(true)
  change(end, "09:00")
  change(breakInput, "90")
  expect(screen.getByText(messages.breakTooLong)).toBeTruthy()
  expect(breakInput.getAttribute("aria-invalid")).toBe("true")
  change(breakInput, "15")

  expect(start.value).toBe("08:00")
  expect(end.value).toBe("09:00")
  expect(screen.getByRole("status").textContent).toContain("0:45")
  expect(download.disabled).toBe(false)
})
