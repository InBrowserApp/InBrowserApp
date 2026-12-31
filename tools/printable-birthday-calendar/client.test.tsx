import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { days, parseMonth } from "./core/birthdays"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("orders birthdays without losing ties, leap days or native digits", () => {
  expect(parseMonth("٢٩ نور\r\n  \n０８ 李\n८ Sam\r๓ Jo\n۲۹ Ali", 29)).toEqual({
    entries: [
      { day: 3, name: "Jo" },
      { day: 8, name: "李" },
      { day: 8, name: "Sam" },
      { day: 29, name: "نور" },
      { day: 29, name: "Ali" },
    ],
  })
  days.forEach((last, i) => {
    const max = new Date(Date.UTC(2024, i + 1, 0)).getUTCDate()
    expect(parseMonth(max + " A", last).issue).toBeUndefined()
    expect(parseMonth(max + 1 + " A", last).issue?.reason).toBe("day")
  })
})
test("reports the first invalid line including blank lines and rejects overflow", () => {
  for (const line of [
    "8",
    "Alex",
    "8/5 Alex",
    "12 ",
    "8 \u200b\u200d",
    "8 \u2800",
  ])
    expect(parseMonth("\n" + line, 31).issue).toEqual({
      line: 2,
      reason: "format",
    })
  expect(parseMonth("8 A\u200dB", 31).entries[0]?.name).toBe("A\u200dB")
  expect(parseMonth("00 Alex", 31).issue?.reason).toBe("day")
  expect(parseMonth("3 " + "李".repeat(17), 31).issue?.reason).toBe("length")
  expect(
    parseMonth(("1 " + "A".repeat(16) + "\n").repeat(7), 31).issue
  ).toEqual({ line: 7, reason: "limit" })
})
test("prints a blank or sorted sheet and points to the invalid month", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const sheet = document.querySelector(".birthday-print")!
  expect(sheet.querySelectorAll("bdi")).toHaveLength(72)
  click(m.example)
  expect(sheet.querySelector("bdi")?.textContent).toBe("Alex")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "Letter" },
  })
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  const box = screen.getByLabelText("February")
  fireEvent.change(box, { target: { value: "30 Lee" } })
  expect(screen.getByRole("alert").textContent).toContain(m.day)
  expect(sheet.textContent).toBe(m.fix)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(screen.getByText(m.fix, { exact: false, selector: "button" }))
  expect(document.activeElement).toBe(box)
  click(m.clear)
  expect(sheet.querySelector("bdi")?.textContent).toBe("")
  click(m.undo)
  expect((box as HTMLTextAreaElement).value).toBe("30 Lee")
  click(m.clear)
  fireEvent.change(box, { target: { value: "28 Kim" } })
  expect(screen.queryByRole("button", { name: m.undo })).toBeNull()
})
