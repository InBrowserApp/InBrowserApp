import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import HbA1cConverter from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  render(<HbA1cConverter lang="en" messages={m} />)
  return [
    screen.getByRole<HTMLInputElement>("textbox", { name: /NGSP/ }),
    screen.getByRole<HTMLInputElement>("textbox", { name: /IFCC/ }),
  ] as const
}
function edit(field: HTMLElement, value: string) {
  fireEvent.change(field, { target: { value } })
}
it("starts empty and copies a labeled result with the estimate", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const [percent, ifcc] = setup()
  expect(ifcc.value).toBe("")
  fireEvent.click(screen.getByText(m.example))
  expect(percent.value).toBe("7.0")
  expect(ifcc.value).toBe("53")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "HbA1c (NGSP) · 7.0 %\nHbA1c (IFCC) · 53 mmol/mol\n" +
      m.average +
      " · 154 mg/dL · 8.6 mmol/L"
  )
  expect(await screen.findByText(m.copied)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(percent.value + ifcc.value).toBe("")
  expect(document.activeElement).toBe(percent)
})
it("edits either field, handles a pasted percent sign and removes stale results", () => {
  const [percent, ifcc] = setup()
  edit(percent, "6.5%")
  expect(percent.value).toBe("6.5")
  expect(ifcc.value).toBe("48")
  edit(percent, "53")
  expect(ifcc.value).toBe("")
  expect(screen.getByRole("alert").textContent).toBe(m.percentError)
  edit(ifcc, "7")
  expect(screen.getByRole("alert").textContent).toBe(m.ifccError)
  edit(ifcc, "20")
  expect(screen.getByText(m.outside)).toBeTruthy()
  expect(percent.value).toBe("4.0")
  edit(ifcc, "53")
  expect(screen.getByText("154")).toBeTruthy()
})
it("keeps displayed and copied digits in the same order as the calculation", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const [percent, ifcc] = setup()
  edit(ifcc, "\u202e84\u202c")
  expect(ifcc.value).toBe("84")
  expect(percent.value).toBe("9.8")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("IFCC) · 84 mmol/mol")
  )
  expect(await screen.findByText(m.copied)).toBeTruthy()
  edit(percent, "%7.0")
  expect(ifcc.value).toBe("53")
})
it("waits while a two-digit IFCC result is being typed", () => {
  const [percent, ifcc] = setup()
  fireEvent.focus(ifcc)
  edit(ifcc, "4")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(ifcc, "48")
  expect(percent.value).toBe("6.5")
  edit(ifcc, "4")
  expect(percent.value).toBe("")
  fireEvent.blur(ifcc)
  expect(screen.getByRole("alert").textContent).toBe(m.ifccError)
})
