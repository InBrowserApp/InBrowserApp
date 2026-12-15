import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import PlaybackSpeedCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const field = (name: string) =>
  screen.getByRole<HTMLInputElement>("textbox", { name })
const button = (name: string) => screen.getByRole("button", { name })

test("updates savings and reports extra time at slower speeds", () => {
  render(<PlaybackSpeedCalculator lang="en" messages={m} />)
  expect(screen.getByText(m.saved)).toBeTruthy()
  expect(screen.getByText("1:00:00")).toBeTruthy()
  fireEvent.click(button("0.75×"))
  expect(field(m.speed).value).toBe("0.75")
  expect(screen.getByText(m.added)).toBeTruthy()
  expect(screen.getByText("2:00:00")).toBeTruthy()
  expect(screen.getByText("0:30:00")).toBeTruthy()
  fireEvent.click(button("1×"))
  expect(screen.getByText(m.difference)).toBeTruthy()
  expect(screen.getByText("0:00:00")).toBeTruthy()
})

test("clears just the duration and removes stale output during edits", () => {
  render(<PlaybackSpeedCalculator lang="en" messages={m} />)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(field(m.hours))
  expect(field(m.speed).value).toBe("1.5")
  expect(screen.queryByText(m.durationError)).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.change(field(m.minutes), { target: { value: "0" } })
  expect(screen.getByText(m.durationError)).toBeTruthy()
  fireEvent.change(field(m.minutes), { target: { value: "-1" } })
  expect(field(m.minutes).getAttribute("aria-invalid")).toBe("true")
  expect(field(m.hours).hasAttribute("aria-invalid")).toBe(false)
  fireEvent.change(field(m.minutes), { target: { value: "120" } })
  expect(screen.getByText("1:20:00")).toBeTruthy()
  fireEvent.change(field(m.speed), { target: { value: "0" } })
  expect(screen.getByText(m.speedError)).toBeTruthy()
  expect(screen.queryByText("1:20:00")).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.change(field(m.speed), { target: { value: "" } })
  expect(screen.queryByText(m.speedError)).toBeNull()
  fireEvent.change(field(m.speed), { target: { value: "2.5x" } })
  expect(screen.getByText("0:48:00")).toBeTruthy()
})

test("pastes a player timestamp, copies the new duration and resets feedback", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<PlaybackSpeedCalculator lang="en" messages={m} />)
  const paste = (text: string) =>
    fireEvent.paste(field(m.seconds), {
      clipboardData: { getData: () => text },
    })
  expect(paste("12")).toBe(true)
  expect(paste("45:30")).toBe(false)
  expect(field(m.hours).value).toBe("0")
  expect(field(m.minutes).value).toBe("45")
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("0:30:20")
  paste("26:00:00")
  expect(button(m.copy)).toBeTruthy()
  expect(screen.getByText("17:20:00")).toBeTruthy()
})

test("uses the local calendar across midnight and refreshes at the next displayed minute", () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 0, 2, 23, 15, 59))
  const format = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  })
  render(<PlaybackSpeedCalculator lang="en" messages={m} />)
  expect(
    screen.getByText(format.format(new Date(2026, 0, 3, 0, 15)))
  ).toBeTruthy()
  act(() => vi.advanceTimersByTime(1000))
  expect(
    screen.getByText(format.format(new Date(2026, 0, 3, 0, 16)))
  ).toBeTruthy()
  fireEvent.change(field(m.hours), { target: { value: "4500000000" } })
  expect(screen.getByText("—")).toBeTruthy()
})

test("accepts speed labels copied with RTL text and corrected timestamps on blur", () => {
  render(<PlaybackSpeedCalculator lang="en" messages={m} />)
  fireEvent.change(field(m.speed), { target: { value: "\u20662×\u2069" } })
  expect(field(m.speed).value).toBe("2")
  expect(button("2×").getAttribute("aria-pressed")).toBe("true")
  const hours = field(m.hours)
  fireEvent.change(hours, { target: { value: "1:61:20" } })
  fireEvent.blur(hours)
  expect(screen.getByText(m.durationError)).toBeTruthy()
  fireEvent.change(hours, { target: { value: "1:51:20" } })
  fireEvent.blur(hours)
  expect(field(m.minutes).value).toBe("51")
  expect(screen.getAllByText("0:55:40")).toHaveLength(2)
})
