import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import MusicPracticeLog from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const portal = () => document.querySelector(".music-practice-print")
it("keeps the weekly preview and print sheet in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<MusicPracticeLog lang="en" messages={m} />)
  expect(portal()?.getAttribute("data-size")).toBe("A4")
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  change(m.paper, "Letter")
  change(m.start, "2")
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.items))
  expect(portal()?.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [view.container, portal()!]) {
    expect(sheet.textContent).toContain("Target BPM")
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(6)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(48)
    expect(sheet.querySelector("tbody th")?.textContent).toBe("Warm-up")
    expect(sheet.querySelector("thead th:last-child")?.textContent).toBe("Tue")
  }
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.clear)
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  view.unmount()
  expect(portal()).toBeNull()
})
it("does not silently print a partial list and recovers after edits", () => {
  render(<MusicPracticeLog lang="en" messages={m} />)
  change(m.items, "Scale\n".repeat(7))
  expect(screen.getByRole("alert").textContent).toBe(m.many)
  expect(portal()?.textContent).toBe(m.many)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.print }).disabled
  ).toBe(true)
  change(m.items, "a".repeat(29))
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  expect(portal()?.textContent).toBe(m.long)
  change(m.items, "Scale\n".repeat(5) + "A\u200dB\n \u200b ")
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    "A\u200dB"
  )
  const label = "🎹".repeat(28)
  change(m.items, ("\n  " + label + "  \n").repeat(6))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    label
  )
})
it("renders a keyboard-scrollable preview before hydration", () => {
  const html = renderToString(<MusicPracticeLog lang="en" messages={m} />)
  expect(html).toContain("<table")
  expect(html).toContain('tabindex="0"')
  expect(html).not.toContain("music-practice-print")
})

it("keeps bar ranges in reading order after editing RTL assignments", () => {
  const sample = "تمرين\nالموازير \u20669–16\u2069"
  const view = render(
    <MusicPracticeLog lang="ar" messages={{ ...m, sample }} />
  )
  click(m.example)
  change(m.items, "تمرين جديد\nالموازير 9–16\nتدريب ٣ - ٥")
  for (const sheet of [view.container, portal()!]) {
    expect(sheet.textContent).toContain("\u20669–16\u2069")
    expect(sheet.textContent).toContain("\u2066٣ - ٥\u2069")
  }
})
