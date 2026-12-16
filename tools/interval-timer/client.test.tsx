import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import IntervalTimer from "./client"
import { format, initial, position, schedule } from "./core/timer"
import m from "./messages/en.json"

const page = <IntervalTimer messages={m} />
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const toggle = () => fireEvent.click(screen.getByRole("checkbox"))
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const time = () => screen.getByRole("timer").textContent
const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(100000)
  document.title = "Interval Timer"
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
test("handles exact boundaries including the last rest and local digits", () => {
  const plan = schedule({
    ...initial,
    rounds: "٨",
    workTime: "２０",
    restTime: "१०",
    prepTime: "๕",
  })!
  expect(format(plan.total)).toBe("04:05")
  expect(position(plan, 4999)).toEqual({ phase: "prep", round: 1, left: 1 })
  expect(position(plan, 5000)).toEqual({ phase: "work", round: 1, left: 20000 })
  expect(position(plan, 25000)).toEqual({
    phase: "rest",
    round: 1,
    left: 10000,
  })
  expect(position(plan, 35000)).toEqual({
    phase: "work",
    round: 2,
    left: 20000,
  })
  expect(position(plan, 244999)).toEqual({ phase: "rest", round: 8, left: 1 })
  expect(position(plan, 245000).phase).toBe("done")
  expect(format(3600001)).toBe("01:00:01")
})
test("holds subsecond progress through pause and catches up after a delayed callback", () => {
  render(page)
  toggle()
  click(m.start)
  advance(1750)
  click(m.pause)
  advance(10000)
  expect(time()).toBe("00:04")
  expect(screen.getByLabelText(m.workTime).closest("fieldset")?.disabled).toBe(
    true
  )
  click(m.resume)
  advance(3200)
  expect(time()).toBe("00:01")
  advance(100)
  expect(document.title).toContain("00:20 · Work")
  vi.setSystemTime(351750)
  fireEvent(document, new Event("visibilitychange"))
  expect(screen.getByText("8 / 8")).toBeTruthy()
  expect(time()).toBe("00:04")
  advance(4000)
  expect(screen.getByText(m.done)).toBeTruthy()
  expect(document.title).toBe("Interval Timer")
  click(m.again)
  expect(time()).toBe("00:05")
  click(m.reset)
  expect(screen.getByText("04:05")).toBeTruthy()
})
test("rejects invalid intervals and runs consecutive rounds when audio is unavailable", () => {
  render(page)
  for (const [label, value] of [
    [m.prepTime, "-1"],
    [m.workTime, "0"],
    [m.restTime, "3600"],
    [m.rounds, "2.5"],
  ] as const) {
    const old = screen.getByLabelText<HTMLInputElement>(label).value
    change(label, value)
    expect(button(m.start).disabled).toBe(true)
    expect(screen.getByRole("alert")).toBeTruthy()
    change(label, old)
  }
  change(m.prepTime, "0")
  change(m.restTime, "0")
  change(m.workTime, "1")
  change(m.rounds, "2")
  click(m.start)
  expect(screen.getByText(m.blocked)).toBeTruthy()
  advance(1000)
  expect(screen.getByText("2 / 2")).toBeTruthy()
  advance(1000)
  expect(time()).toBe("00:00")
  change(m.rounds, "3")
  expect(screen.getByText("00:03")).toBeTruthy()
})
function fakeAudio() {
  const tones: number[] = []
  const close = vi.fn()
  class Audio {
    state = "running"
    currentTime = 0
    close = close
    resume() {
      return Promise.resolve()
    }
    createOscillator() {
      const frequency = { value: 0 }
      return {
        frequency,
        connect: vi.fn(),
        start: () => tones.push(frequency.value),
        stop: vi.fn(),
      }
    }
    createGain() {
      return {
        gain: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
      }
    }
  }
  return { Audio, tones, close }
}
test("signals each visible transition once and closes audio on unmount", async () => {
  const { Audio, tones, close } = fakeAudio()
  vi.stubGlobal("AudioContext", Audio)
  const view = render(page)
  toggle()
  await act(async () => {
    toggle()
    click(m.start)
  })
  advance(5000)
  advance(20000)
  expect(tones).toEqual([880, 440])
  advance(220000)
  expect(tones).toEqual([880, 440, 880, 880])
  view.unmount()
  expect(close).toHaveBeenCalledOnce()
})
test("waits for audio activation without replaying after reset or resume", async () => {
  const { Audio, tones } = fakeAudio()
  let activate: () => void
  class Delayed extends Audio {
    override state = "suspended"
    override resume() {
      if (this.state === "running") return Promise.resolve()
      return new Promise<void>((resolve) => {
        activate = () => {
          this.state = "running"
          resolve()
        }
      })
    }
  }
  vi.stubGlobal("AudioContext", Delayed)
  const view = render(page)
  change(m.prepTime, "0")
  change(m.restTime, "0")
  change(m.workTime, "1")
  change(m.rounds, "2")
  click(m.start)
  expect(tones).toEqual([])
  await act(async () => activate())
  expect(tones).toEqual([880])
  advance(750)
  click(m.pause)
  const bar = view.container.querySelector<HTMLElement>("[style]")!
  expect(bar.style.width).toBe("37.5%")
  await act(async () => {
    click(m.resume)
  })
  advance(100)
  expect(bar.style.width).toBe("42.5%")
  advance(200)
  expect(tones).toEqual([880, 880])
  advance(1000)
  expect(tones).toEqual([880, 880, 880, 880])
  view.unmount()
  render(page)
  change(m.prepTime, "0")
  click(m.start)
  click(m.reset)
  await act(async () => activate())
  expect(tones).toHaveLength(4)
})
