import { afterEach, test, expect } from "vitest"
import { cleanup, screen, render, fireEvent } from "@testing-library/react"
import { calculate } from "./core/power"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)
test("uses the whole-watt FTP estimate before calculating each upper limit", () => {
  const sample = calculate("260", "test", "en")!
  expect(sample.ftp).toBe(247)
  expect(sample.ranges.map((r) => r.high)).toEqual([135, 185, 222, 259, 296])
  expect(calculate("250", "test", "en")?.ftp).toBe(238)
})
test("recognizes native digits and rejects invalid inputs", () => {
  for (const [raw, lang] of [
    ["２５０", "ja"],
    ["٢٥٠", "ar"],
    ["२५०", "hi"],
    ["๒๕๐", "th"],
  ] as const)
    expect(calculate(raw, "known", lang)?.ftp).toBe(250)
  for (const raw of ["1e2", "0", "9", "2001", "100.5", "-1", "٢٥٠"])
    expect(calculate(raw, "known", "en")).toBeNull()
})
test("shows seven zones, preserves edits separately and clears stale values", () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const watts = () =>
    Array.from(container.querySelectorAll("dd"), (el) => el.textContent)
  expect(watts()).toEqual([
    "0–137 W",
    "138–187 W",
    "188–225 W",
    "226–262 W",
    "263–300 W",
    "≥301 W",
    messages.maximal,
  ])
  const edit = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  screen.getByText(">55–75%")
  edit("10")
  expect(watts()[3]).toBe("10 W")
  click(messages.test)
  screen.getByText("247 W")
  edit("9")
  screen.getByRole("alert")
  expect(watts()).toEqual([])
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)
  click(messages.clear)
  screen.getByText(messages.empty)
  click(messages.example)
  screen.getByText("247 W")
  click(messages.known)
  expect(watts()[3]).toBe("10 W")
})
test("isolates copied watt ranges for RTL and keeps the sprint description unnumbered", async () => {
  const { container } = render(<Client lang="ar" messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.copy }))
  await screen.findByText(messages.copied)
  const copied = await navigator.clipboard.readText()
  expect(copied).toContain(
    "\u2066" + container.querySelectorAll("dd")[1]!.textContent + "\u2069"
  )
  expect(copied.split("\n").at(-1)).toBe(
    "Z7 · " + messages.sprint + " · " + messages.maximal
  )
})
