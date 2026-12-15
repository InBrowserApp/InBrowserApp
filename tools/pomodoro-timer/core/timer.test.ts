import { expect, it } from "vitest"
import {
  duration,
  catchUp,
  formatTime,
  initial,
  pause,
  selectPhase,
  start,
} from "./timer"

it("offers three short breaks, then a long break before a new set", () => {
  let timer = initial
  for (let i = 1; i <= 4; i++) {
    timer = catchUp(start(timer, 100, 1500000), 1500100)
    expect(timer.phase).toBe(i === 4 ? "longBreak" : "shortBreak")
    expect(timer.completed).toBe(i)
    expect(timer.endsAt).toBe(0)
    timer = catchUp(start(timer, 200, i === 4 ? 900000 : 300000), 900200)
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
  expect(pause(resumed, 71877)).toEqual(catchUp(resumed, 71877))
})

it("does not count a reset or manual change", () => {
  const timer = { ...initial, completed: 2 }
  const paused = pause(start(timer, 1000, 60000), 2000)
  expect(selectPhase(paused, "focus")).toEqual(timer)
  expect(selectPhase(paused, "longBreak").completed).toBe(2)
})

it("ignores duplicate wake events until the next phase starts", () => {
  const active = start(selectPhase(initial, "shortBreak"), 1000, 60000)
  expect(catchUp(active, 1200)).toBe(active)
  const done = catchUp(active, 100000)
  expect(done.phase).toBe("focus")
  expect(catchUp(done, 200000)).toBe(done)
  expect(done.completed).toBe(0)
})

it.each([
  ["１", 1],
  ["९९", 99],
  ["٢٥", 25],
  ["๕", 5],
  ["۱۵", 15],
  ["0", 0],
  ["100", 0],
  ["2,5", 0],
  ["", 0],
  ["-5", 0],
  ["2e1", 0],
])("reads whole minutes from %s", (text, minutes) => {
  expect(duration(text)).toBe(minutes * 60000)
})

it("shows two-digit minutes even for intervals longer than an hour", () => {
  expect(formatTime(99 * 60000)).toBe("99:00")
  expect(formatTime(59000)).toBe("00:59")
  expect(formatTime(1)).toBe("00:01")
})
