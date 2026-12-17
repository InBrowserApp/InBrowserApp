import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, afterEach, expect, test, vi } from "vitest"
import Alarm from "./client"
import { nextAlarm, remaining } from "./core/alarm"
import m from "./messages/en.json"

const page = <Alarm lang="en" messages={m} />
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const choose = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const start = new Date(2026, 0, 10, 23, 59, 58)
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(start)
  document.title = "Clock"
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
test("finds the next local minute and rounds partial countdown seconds up", () => {
  expect(nextAlarm(+start, 0, 0)).toEqual(+start + 2000)
  expect(nextAlarm(+start, 23, 59)).toEqual(+new Date(2026, 0, 11, 23, 59))
  expect(remaining(3600001)).toBe("01:00:01")
  expect(remaining(90000000)).toBe("25:00:00")
})
test("tests the tone, rings, snoozes from the click, and stops", () => {
  const stop = vi.fn(),
    play = vi.fn(),
    close = vi.fn()
  vi.stubGlobal(
    "AudioContext",
    class {
      state = "running"
      currentTime = 12
      sampleRate = 8000
      close = close
      async resume() {}
      createBuffer() {
        return { getChannelData: () => new Float32Array(16000) }
      }
      createBufferSource() {
        return { connect: vi.fn(), start: play, stop }
      }
    }
  )
  const { unmount } = render(page)
  click(m.test)
  expect(stop).toHaveBeenCalledWith(12.7)
  choose(m.label, "Tea")
  choose(m.hour, "0")
  choose(m.minute, "0")
  click(m.set)
  expect(screen.getByRole("timer").textContent).toBe("00:00:02")
  act(() => vi.advanceTimersByTime(2000))
  expect(screen.getByRole("alert").textContent).toContain("Tea")
  expect(document.title).toContain(m.ring)
  expect(stop).toHaveBeenCalledWith(72)
  vi.setSystemTime(start)
  fireEvent(document, new Event("visibilitychange"))
  expect(screen.getByRole("alert").textContent).toContain("Tea")
  act(() => vi.advanceTimersByTime(3000))
  expect(play).toHaveBeenCalledTimes(2)
  click(m.snooze)
  expect(screen.getByRole("timer").textContent).toBe("00:05:00")
  expect(document.title).toBe("Clock")
  vi.setSystemTime(+start + 307000)
  fireEvent(document, new Event("visibilitychange"))
  expect(play).toHaveBeenCalledTimes(3)
  click(m.stop)
  expect(document.title).toBe("Clock")
  expect(stop).toHaveBeenLastCalledWith()
  click(m.set)
  click(m.cancel)
  expect(screen.queryByRole("timer")).toBeNull()
  unmount()
  expect(close).toHaveBeenCalledOnce()
})
test("alerts visually when sound is unavailable and cancels timers on unmount", () => {
  vi.stubGlobal("AudioContext", undefined)
  const { unmount } = render(page)
  click(m.set)
  expect(screen.getByText(m.blocked)).toBeTruthy()
  vi.setSystemTime(+start + 660000)
  fireEvent(document, new Event("visibilitychange"))
  expect(screen.getByText(m.ring)).toBeTruthy()
  unmount()
  expect(document.title).toBe("Clock")
  expect(vi.getTimerCount()).toBe(0)
})
test("reports a denied resume", async () => {
  vi.stubGlobal(
    "AudioContext",
    class {
      state = "suspended"
      async resume() {
        throw new Error()
      }
      async close() {}
    }
  )
  render(page)
  await act(async () => {
    click(m.set)
  })
  expect(screen.getByText(m.blocked)).toBeTruthy()
})
