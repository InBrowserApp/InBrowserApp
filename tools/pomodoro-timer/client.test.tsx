import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import PomodoroTimer from "./client"
import { initial } from "./core/timer"
import ar from "./messages/ar.json"
import m from "./messages/en.json"

const page = <PomodoroTimer messages={m} />
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const time = () => screen.getByRole("timer").textContent
const toggleSound = () => fireEvent.click(screen.getByRole("checkbox"))
const minutes = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(100000)
  document.title = "Pomodoro Timer"
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
  sessionStorage.clear()
})

test("restores paused and running sessions across reloads and resets only this interval", () => {
  const first = render(page)
  toggleSound()
  minutes(m.focus, "1")
  click(m.start)
  advance(1250)
  expect(document.title).toBe("00:59 · Focus · Pomodoro Timer")
  expect(button(m.shortBreak).disabled).toBe(true)
  click(m.pause)
  advance(8000)
  first.unmount()
  expect(document.title).toBe("Pomodoro Timer")
  const second = render(page)
  expect(time()).toBe("00:59")
  click(m.resume)
  advance(1000)
  second.unmount()
  advance(3500)
  render(page)
  expect(time()).toBe("00:55")
  click(m.reset)
  expect(time()).toBe("01:00")
  expect(document.title).toBe("Pomodoro Timer")
  click(m.longBreak)
  expect(time()).toBe("15:00")
})

test("catches up after a sleeping tab without consuming the following break", () => {
  render(page)
  toggleSound()
  click(m.start)
  vi.setSystemTime(4000000)
  fireEvent(document, new Event("visibilitychange"))
  expect(time()).toBe("05:00")
  expect(screen.getByText(m.focusDone)).toBeTruthy()
  expect(screen.getByText("1 / 4")).toBeTruthy()
  advance(600000)
  expect(time()).toBe("05:00")
  click(m.start)
  vi.setSystemTime(6000000)
  restorePage()
  expect(screen.getByText(m.breakDone)).toBeTruthy()
  expect(time()).toBe("25:00")
  expect(screen.getByText("1 / 4")).toBeTruthy()
})

test("finishes an overdue interval only once across reloads", () => {
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({ ...initial, endsAt: 50000, completed: 3, sound: false })
  )
  render(page).unmount()
  render(page)
  expect(time()).toBe("15:00")
  expect(screen.getByText("4 / 4")).toBeTruthy()
  expect(document.title).toContain(m.focusDone)
  click(m.focus)
  click(m.start)
  expect(screen.getByText("0 / 4")).toBeTruthy()
})

test("allows corrections before starting without replacing the other durations", () => {
  render(page)
  minutes(m.shortBreak, "9")
  minutes(m.focus, "")
  expect(time()).toBe("–:––")
  expect(button(m.start).disabled).toBe(true)
  expect(screen.getByText(m.durationError)).toBeTruthy()
  minutes(m.focus, "18")
  expect(time()).toBe("18:00")
  expect(button(m.start).disabled).toBe(false)
  click(m.shortBreak)
  expect(time()).toBe("09:00")
})

test("still counts down if the tab cannot store its state or enable sound", () => {
  vi.stubGlobal("sessionStorage", {
    getItem() {
      throw new Error()
    },
    setItem() {
      throw new Error()
    },
  })
  vi.stubGlobal("AudioContext", undefined)
  render(page)
  click(m.start)
  expect(screen.getByText(m.silent)).toBeTruthy()
  advance(2000)
  fireEvent(window, new Event("pageshow"))
  expect(time()).toBe("24:58")
  restorePage()
  expect(time()).toBe("24:58")
  toggleSound()
  expect(screen.queryByText(m.silent)).toBeNull()
})

test("ignores malformed saved settings", () => {
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({ ...initial, minutes: { focus: "0" } })
  )
  render(page)
  expect(time()).toBe("25:00")
})

test("plays a single short chime, cleans up audio and respects the sound control", async () => {
  const stop = vi.fn()
  const close = vi.fn()
  const connect = vi.fn()
  vi.stubGlobal(
    "AudioContext",
    class {
      state = "running"
      currentTime = 3
      resume = vi.fn()
      close = close
      createOscillator = () => ({
        frequency: { value: 0 },
        connect,
        start: vi.fn(),
        stop,
      })
      createGain = () => ({
        connect,
        gain: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
      })
    }
  )
  const { unmount } = render(page)
  toggleSound()
  await act(async () => {
    toggleSound()
  })
  await act(async () => {
    click(m.start)
  })
  vi.setSystemTime(2000000)
  advance(1000)
  expect(stop).toHaveBeenCalledTimes(1)
  click(m.focus)
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({
      ...initial,
      phase: "shortBreak",
      finished: true,
      completed: 1,
    })
  )
  restorePage()
  expect(stop).toHaveBeenCalledTimes(1)
  toggleSound()
  click(m.start)
  vi.setSystemTime(3000000)
  advance(1000)
  expect(stop).toHaveBeenCalledTimes(1)
  unmount()
  expect(close).toHaveBeenCalledTimes(1)
})

test("warns before a restored interval finishes if the browser blocks autoplay", () => {
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({ ...initial, endsAt: 101000 })
  )
  vi.stubGlobal(
    "AudioContext",
    class {
      state = "suspended"
      resume = () => new Promise<void>(() => {})
      close = vi.fn()
    }
  )
  render(page)
  expect(screen.getByText(m.silent)).toBeTruthy()
  expect(time()).toBe("00:01")
  advance(1000)
  expect(screen.getByText(m.focusDone)).toBeTruthy()
  expect(time()).toBe("05:00")
})

test("restores an already finished interval without attempting to replay a chime", () => {
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({
      ...initial,
      finished: true,
      phase: "shortBreak",
      completed: 1,
    })
  )
  render(page)
  expect(screen.getByText(m.focusDone)).toBeTruthy()
  expect(screen.queryByText(m.silent)).toBeNull()
})

function restorePage() {
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
}

test("preserves localized minutes and the running timer across language changes", () => {
  const first = render(<PomodoroTimer messages={ar} />)
  minutes(ar.focus, "١٥")
  toggleSound()
  click(ar.start)
  first.unmount()
  render(page)
  expect(time()).toBe("15:00")
  expect(button(m.pause)).toBeTruthy()
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe(
    "false"
  )
})

test("a cached page respects a reset elsewhere even past its old deadline", () => {
  render(page)
  toggleSound()
  minutes(m.focus, "1")
  click(m.start)
  fireEvent(window, new Event("pagehide"))
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({ ...initial, sound: false })
  )
  vi.setSystemTime(9000000)
  fireEvent(document, new Event("visibilitychange"))
  restorePage()
  advance(1000)
  expect(time()).toBe("25:00")
  expect(screen.getByText("0 / 4")).toBeTruthy()
  expect(button(m.start)).toBeTruthy()
})

test("restores a running break on an idle page and finishes just that break", () => {
  render(page)
  sessionStorage.setItem(
    "pomodoro-timer",
    JSON.stringify({
      ...initial,
      sound: false,
      phase: "shortBreak",
      endsAt: 101000,
    })
  )
  restorePage()
  expect(time()).toBe("00:01")
  advance(1000)
  fireEvent(document, new Event("visibilitychange"))
  restorePage()
  expect(time()).toBe("25:00")
  expect(screen.getByText("0 / 4")).toBeTruthy()
  expect(screen.getByText(m.breakDone)).toBeTruthy()
})
