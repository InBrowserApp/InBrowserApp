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

test("compares repayment methods and preserves edits while an invalid interest rate is corrected", () => {
  render(<Client lang="en" messages={messages} />)
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("1,066.19")
  fireEvent.click(screen.getByRole("radio", { name: messages.equalPrincipal }))
  expect(status.textContent).toContain("1,120.00")
  expect(status.textContent).toContain("780.00")

  const rate = screen.getByLabelText<HTMLInputElement>(messages.annualRate)
  change(rate, "-1")
  expect(rate.getAttribute("aria-invalid")).toBe("true")
  expect(rate.value).toBe("-1")
  expect(screen.queryByRole("table")).toBeNull()
  change(rate, "0")
  expect(status.textContent).toContain("12,000.00")
  expect(screen.getByRole("table")).toBeTruthy()
})

test("accepts fractional years with whole-month terms and exports the complete schedule", async () => {
  render(<Client lang="en" messages={messages} />)
  const term = screen.getByLabelText(messages.term)
  change(term, "1.5")
  const table = screen.getByRole("table")
  expect(within(table).getAllByRole("row")).toHaveLength(13)
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(within(table).getAllByRole("row")).toHaveLength(7)
  expect(screen.getByText("13–18 of 18")).toBeTruthy()
  expect(
    screen
      .getByRole("button", { name: messages.next })
      .getAttribute("aria-disabled")
  ).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("loan-amortization.csv")
  const lines = (await blob.text()).trim().split("\r\n")
  expect(lines).toHaveLength(19)
  expect(lines[18]).toMatch(/^18,.*0\.00$/)

  change(screen.getByRole("combobox", { name: messages.termUnit }), "months")
  expect(term.getAttribute("aria-invalid")).toBe("true")
  change(term, "2")
  expect(screen.getAllByRole("row")).toHaveLength(3)
})
