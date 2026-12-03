import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const change = (input: HTMLElement, value: string) =>
  fireEvent.change(input, { target: { value } })

test("previews pages and exports the complete inclusive date range", async () => {
  render(<Client lang="en" messages={messages} />)
  change(screen.getByLabelText(messages.startDate), "2027-01-04")
  change(screen.getByLabelText(messages.endDate), "2027-01-21")
  expect(screen.getByRole("status").textContent).toBe("1–14 of 18")
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(screen.getByRole("status").textContent).toBe("15–18 of 18")
  expect(
    screen
      .getByRole("button", { name: messages.next })
      .getAttribute("aria-disabled")
  ).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(screen.getByRole("status").textContent).toBe("1–14 of 18")

  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("shift-schedule.csv")
  const lines = (await blob.text()).trim().split("\r\n")
  expect(lines).toHaveLength(19)
  expect(lines[1]).toBe("2027-01-04,Day shift")
  expect(lines[5]).toBe("2027-01-08,Day off")
  expect(lines[18]).toBe("2027-01-21,Day shift")
})

test("updates a rotation, preserves invalid entries for correction, and handles a one-day range", () => {
  render(<Client lang="en" messages={messages} />)
  const start = screen.getByLabelText<HTMLInputElement>(messages.startDate)
  const end = screen.getByLabelText<HTMLInputElement>(messages.endDate)
  const preset = screen.getByRole("combobox", { name: messages.preset })
  const download = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.download,
  })
  change(start, "2027-01-04")
  change(end, "2027-01-03")
  expect(screen.getByText(messages.endBeforeStart)).toBeTruthy()
  expect(end.value).toBe("2027-01-03")
  expect(download.disabled).toBe(true)

  change(end, "2027-01-04")
  expect(screen.getAllByRole("group", { name: /Block/ })).toHaveLength(2)
  const first = screen.getByRole("group", { name: "Block 1" })
  const days = within(first).getByLabelText<HTMLInputElement>(messages.days)
  change(days, "-2")
  expect(days.getAttribute("aria-invalid")).toBe("true")
  expect(preset.textContent).toContain(messages.custom)
  expect(download.disabled).toBe(true)
  change(days, "1")
  change(within(first).getByLabelText(messages.shift), "eveningShift")
  expect(
    within(screen.getByRole("table")).getByText(messages.eveningShift)
  ).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(2)

  fireEvent.click(screen.getByRole("button", { name: messages.addBlock }))
  expect(screen.getAllByRole("group", { name: /Block/ })).toHaveLength(3)
  fireEvent.click(screen.getByRole("button", { name: "Remove block 3" }))
  expect(screen.getAllByRole("group", { name: /Block/ })).toHaveLength(2)
})

test("prints the full date range from a paginated preview", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  try {
    render(<Client lang="en" messages={messages} />)
    change(screen.getByLabelText(messages.startDate), "2027-01-04")
    change(screen.getByLabelText(messages.endDate), "2027-01-21")
    fireEvent.click(screen.getByRole("button", { name: messages.next }))
    fireEvent.click(screen.getByRole("button", { name: messages.printReport }))

    const report = document.body.querySelector(".tool-print-report")!
    expect(print).toHaveBeenCalledOnce()
    expect(report.querySelectorAll("tbody tr")).toHaveLength(18)
    expect(report.querySelector("time")?.dateTime).toBe("2027-01-04")

    fireEvent(window, new Event("afterprint"))
    expect(document.body.querySelector(".tool-print-report")).toBeNull()
    expect(screen.getByRole("status").textContent).toBe("15–18 of 18")
  } finally {
    vi.unstubAllGlobals()
  }
})
