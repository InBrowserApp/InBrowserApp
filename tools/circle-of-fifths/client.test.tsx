/// <reference lib="es2024.promise" />
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { circle, keys, signature } from "./core/fifths"

function oscillator() {
  return {
    frequency: { value: 0 },
    connect: vi.fn().mockReturnThis(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: vi.fn(),
  }
}
const tones: ReturnType<typeof oscillator>[] = []
const resume = vi.fn(async () => {})
const close = vi.fn()
class Audio {
  currentTime = 0
  close = close
  resume = resume
  createGain() {
    return {
      gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
    }
  }
  createOscillator() {
    const tone = oscillator()
    tones.push(tone)
    return tone
  }
}
afterEach(() => {
  cleanup()
  tones.length = 0
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.useRealTimers()
})
function exercise() {
  vi.stubGlobal("AudioContext", Audio)
  return render(<Client messages={m} />)
}
const btn = (name: string) => screen.getByRole("button", { name })
async function click(name: string) {
  await act(async () => {
    fireEvent.click(btn(name))
  })
}
const major = "Play scale · C · Major"
const minor = "Play scale · A · Natural minor"

test("retains the chosen spelling and shows each pitch class exactly once", () => {
  for (const { fifths } of keys) {
    const wheel = circle(fifths)
    expect(wheel).toHaveLength(12)
    expect(wheel[(fifths + 12) % 12]?.fifths).toBe(fifths)
    expect(wheel.map((k) => (k.fifths + 12) % 12)).toEqual(
      Array.from({ length: 12 }, (_, i) => i)
    )
  }
  expect(signature(-7).major.notes.join(" ")).toBe("C♭ D♭ E♭ F♭ G♭ A♭ B♭")
  expect(signature(7).minor.chords.join(" ")).toBe("A♯m B♯° C♯ D♯m E♯m F♯ G♯")
})
test("switches relative keys and stops on selection, completion, replay and unmount", async () => {
  const view = exercise()
  expect(screen.getByRole("status").textContent).toContain(m.none)
  await click(major)
  expect(tones[0]?.frequency.value).toBeCloseTo(261.626)
  expect(tones[7]?.frequency.value).toBeCloseTo(523.251)
  await click(minor)
  expect(tones[8]?.frequency.value).toBe(440)
  act(() => tones[7]!.onended())
  await click("Stop · A · Natural minor")
  await click("D / Bm")
  expect(screen.getByRole("status").textContent).toContain("F♯ C♯")
  await click("Play scale · D · Major")
  act(() => tones.at(-1)!.onended())
  await click("Play scale · B · Natural minor")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "-6" } })
  expect(btn("G♭ / E♭m").getAttribute("aria-pressed")).toBe("true")
  await click("Play scale · G♭ · Major")
  view.unmount()
  expect(close).toHaveBeenCalledTimes(5)
})
test("ignores stale requests whether they start or fail", async () => {
  exercise()
  const first = Promise.withResolvers<void>()
  const second = Promise.withResolvers<void>()
  resume.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise)
  await click(major)
  await click(minor)
  await click(major)
  await act(async () => {
    first.resolve()
    second.reject()
  })
  expect(tones).toHaveLength(8)
  expect(screen.queryByRole("alert")).toBeNull()
})
test("recovers from unavailable and suspended audio", async () => {
  vi.useFakeTimers()
  exercise()
  vi.stubGlobal("AudioContext", undefined)
  await click(major)
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  vi.stubGlobal("AudioContext", Audio)
  resume.mockReturnValueOnce(new Promise(() => {}))
  await click(minor)
  await act(() => vi.advanceTimersByTimeAsync(5000))
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  await click(major)
  expect(screen.queryByRole("alert")).toBeNull()
})
