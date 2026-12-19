/// <reference lib="es2024.promise" />
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { chord, roots, types } from "./core/pch"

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
test("spells the seventh, suspended and altered degrees", () => {
  expect(chord("B♭", "dim7", 3)).toEqual({
    symbol: "B♭dim7/A♭♭",
    notes: [
      { name: "A♭♭", midi: 67 },
      { name: "B♭", midi: 70 },
      { name: "D♭", midi: 73 },
      { name: "F♭", midi: 76 },
    ],
  })
  expect(chord("F♯", "aug", 0).notes[2]?.name).toBe("C♯♯")
  expect(chord("C", "sus2", 1).symbol).toBe("Csus2/D")
  expect(chord("C", "sus4", 1).symbol).toBe("Csus4/F")
  expect(chord("G", "minor", 2).symbol).toBe("Gm/D")
})
test("keeps every inversion tightly ordered within the displayed keyboard", () => {
  for (const r of roots)
    for (const t of types) {
      const initial = chord(r, t, 0)
      initial.notes.forEach((bass, i) => {
        const { notes } = chord(r, t, i)
        expect(notes[0]!.name).toBe(bass.name)
        expect(notes[0]!.midi).toBeLessThan(72)
        expect(notes.at(-1)!.midi - notes[0]!.midi).toBeLessThan(12)
        expect(
          notes.every(
            (n, j) => n.midi >= 60 && (!j || n.midi > notes[j - 1]!.midi)
          )
        ).toBe(true)
      })
    }
})
test("plays together or apart and stops on selection changes", async () => {
  exercise()
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("combobox")[i]!, { target: { value } })
  await click(m.chord)
  expect(tones[0]?.frequency.value).toBeCloseTo(261.626)
  expect(tones[2]!.start).toHaveBeenCalledWith(0.04)
  change(0, "F♯")
  expect(close).toHaveBeenCalledOnce()
  change(1, "maj7")
  change(2, "3")
  expect(screen.getByText("F♯maj7/E♯")).toBeTruthy()
  await click(m.arpeggio)
  expect(tones[4]!.start).toHaveBeenCalledWith(expect.closeTo(0.46))
  act(() => tones.at(-1)!.onended())
  await click(m.chord)
  await click(m.stop)
  change(1, "minor")
  expect(screen.getByText("F♯m")).toBeTruthy()
})
test("ignores obsolete audio and reports blocked playback", async () => {
  exercise()
  const pending = Promise.withResolvers<void>()
  const stale = Promise.withResolvers<void>()
  resume
    .mockReturnValueOnce(pending.promise)
    .mockReturnValueOnce(stale.promise)
    .mockRejectedValueOnce(new Error())
  await click(m.chord)
  await click(m.arpeggio)
  await click(m.chord)
  await act(async () => {
    pending.resolve()
    stale.reject()
  })
  expect(tones).toHaveLength(0)
  expect(screen.getByRole("alert").textContent).toBe(m.error)
})
test("recovers from a stalled audio context", async () => {
  vi.useFakeTimers()
  exercise()
  resume.mockReturnValueOnce(new Promise(() => {}))
  await click(m.chord)
  await act(() => vi.advanceTimersByTimeAsync(5000))
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  await click(m.arpeggio)
  expect(tones).toHaveLength(3)
})
