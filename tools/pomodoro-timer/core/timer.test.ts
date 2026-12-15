import { expect, it } from "vitest"
import {
  duration,
  finish,
  formatTime,
  initial,
  pause,
  selectPhase,
  start,
} from "./timer"

it("offers three short breaks, then a long break before a new set", () => {
  let timer = initial
  for (let i = 1; i <= 4; i++) {
    timer = finish(start(timer, 100, 1500000))
    expect(timer.phase).toBe(i === 4 ? "longBreak" : "shortBreak")
    expect(timer.completed).toBe(i)
    expect(timer.endsAt).toBe(0)
    timer = finish(start(timer, 200, i === 4 ? 900000 : 300000))
    expect(timer.phase).toBe("focus")
    expect(timer.completed).toBe(i)
  }
  expect(start(timer, 300, 1500000).completed).toBe(0)
})

it("resumes from the exact remainder and rounds only the display", () => {
  const started = start(initial, 1000, 60000)
  const paused = pause(started, 59123)
  expect(paused.pausedMs).toBe(1877)
  expect(formatTime(paused.pausedMs)).toBe("00:02")
  const resumed = start(paused, 70000, 60000)
  expect(resumed.endsAt).toBe(71877)
  expect(pause(resumed, 71877)).toEqual(finish(resumed))
})

it("does not count a reset, a manual change or a break as a focus session", () => {
  const paused = pause(start(initial, 1000, 60000), 2000)
  expect(selectPhase(paused, "focus")).toEqual(initial)
  expect(finish(selectPhase(initial, "longBreak")).completed).toBe(0)
})

it.each([
  ["１", "ja", 1],
  ["९९", "hi", 99],
  ["٢٥", "ar", 25],
  ["0", "en", 0],
  ["100", "en", 0],
  ["2,5", "de", 0],
  ["", "en", 0],
  ["-5", "en", 0],
])("reads %s minutes in %s", (text, lang, minutes) => {
  expect(duration(text, lang)).toBe(minutes * 60000)
})

it("shows two-digit minutes even for intervals longer than an hour", () => {
  expect(formatTime(99 * 60000)).toBe("99:00")
  expect(formatTime(59000)).toBe("00:59")
  expect(formatTime(1)).toBe("00:01")
})
