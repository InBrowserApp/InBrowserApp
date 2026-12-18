import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Calculator from "./client"
import { adjacent, calculate, localDate, noon } from "./core/luna"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

test("matches USNO phases across the 2026 January full moon", () => {
  const result = calculate(new Date("2026-01-02T12:00Z"))
  expect(result.phase).toBe("nearFull")
  expect(result.waxing).toBe(true)
  expect(result.fraction).toBeCloseTo(0.986, 3)
  expect(result.events.map((e) => e.phase)).toEqual([
    "full",
    "last",
    "new",
    "first",
  ])
  expect(result.events[0]!.instant.toISOString()).toBe(
    "2026-01-03T10:03:00.000Z"
  )
  const after = calculate(new Date("2026-01-03T12:00Z"))
  expect(after.waxing).toBe(false)
  expect(after.events[0]!.phase).toBe("last")
})

test("steps by civil date and rejects normalized invalid dates", () => {
  for (const value of [
    "",
    "1899-12-31",
    "2101-01-01",
    "2025-02-29",
    "1900-02-29",
  ])
    expect(noon(value)).toBeNull()
  expect(adjacent(noon("2024-02-28")!, 1)).toBe("2024-02-29")
  expect(localDate(noon("2100-12-31")!)).toBe("2100-12-31")
  vi.stubEnv("TZ", "Pacific/Apia")
  expect(adjacent(noon("2011-12-29")!, 1)).toBe("2011-12-31")
  expect(noon("2011-12-30")).toBeNull()
  expect(adjacent(noon("2011-12-31")!, -1)).toBe("2011-12-29")
  vi.stubEnv("TZ", "Africa/Khartoum")
  expect(adjacent(noon("2000-01-14")!, 1)).toBe("2000-01-16")
  expect(adjacent(noon("2000-01-16")!, -1)).toBe("2000-01-14")
})

test("switches from live time to local noon, steps dates, clears stale events and returns to now", () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 0, 2, 23, 59, 59))
  const { container } = render(<Calculator lang="en" messages={m} />)
  const field = screen.getByLabelText(m.date) as HTMLInputElement
  const button = (name: string) => screen.getByRole("button", { name })
  const fill = (value: string) => fireEvent.change(field, { target: { value } })
  expect(field.value).toBe("2026-01-02")
  act(() => vi.advanceTimersByTime(1000))
  expect(field.value).toBe("2026-01-03")
  fireEvent.click(button(m.noon))
  screen.getByText(m.noon)
  fireEvent.click(button(m.previous))
  expect(field.value).toBe("2026-01-02")
  fireEvent.click(button(m.next))
  expect(field.value).toBe("2026-01-03")
  fill("1900-01-01")
  expect(button(m.previous)).toHaveProperty("disabled", true)
  fill("2100-12-31")
  expect(button(m.next)).toHaveProperty("disabled", true)
  fill("")
  screen.getByText(m.invalid)
  expect(container.querySelector("time")).toBeNull()
  fireEvent.click(button(m.now))
  expect(container.querySelectorAll("time")).toHaveLength(4)
  expect(field.value).toBe("2026-01-03")
})
