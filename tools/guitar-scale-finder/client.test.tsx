/// <reference lib="es2024.promise" />
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { scaleNotes } from "./core/fret"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test("spells degrees according to the scale, including the two fifths in minor blues", () => {
  expect(scaleNotes(1, "major").map((n) => n.name)).toEqual([
    "D♭",
    "E♭",
    "F",
    "G♭",
    "A♭",
    "B♭",
    "C",
  ])
  expect(scaleNotes(1, "minor").map((n) => n.name)).toEqual([
    "C♯",
    "D♯",
    "E",
    "F♯",
    "G♯",
    "A",
    "B",
  ])
  expect(scaleNotes(9, "blues").map((n) => n.name)).toEqual([
    "A",
    "C",
    "D",
    "E♭",
    "E",
    "G",
  ])
})
const button = (name: string) => screen.getByRole("button", { name })
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
test("switches degrees and roots without moving the relative pentatonic pattern", () => {
  const { container } = render(<Client messages={m} />)
  const positions = () =>
    Array.from(container.querySelectorAll("button"), (e) => e.dataset.position)
  const original = positions()
  const a = button("String 6, fret 5, A, degree 1")
  expect(a.dataset.root).toBe("true")
  change(m.scale, "majorPentatonic")
  change(m.root, "0")
  change(m.labels, "degrees")
  expect(positions()).toEqual(original)
  expect(a.dataset.root).toBe("false")
  expect(a.textContent).toBe("6")
  expect(button("String 6, fret 8, C, degree 1").dataset.root).toBe("true")
})
test("arrows skip unmarked frets, select the closest note and keep one tab stop", () => {
  const { container } = render(<Client messages={m} />)
  const first = button("String 1, fret 0, E, degree 5")
  act(() => first.focus())
  for (const key of [
    "ArrowUp",
    "ArrowLeft",
    "ArrowRight",
    "ArrowDown",
    "ArrowLeft",
    "ArrowUp",
  ]) {
    fireEvent.keyDown(document.activeElement!, { key })
  }
  expect(document.activeElement).toBe(first)
  fireEvent.keyDown(first, { key: "ArrowRight" })
  expect(document.activeElement).toBe(button("String 1, fret 3, G, degree ♭7"))
  expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
})

test("on a vertical neck arrows follow the visible string and fret axes", () => {
  render(<Client messages={m} />)
  screen
    .getByRole("group", { name: m.board })
    .style.setProperty("--vertical", "1")
  const first = button("String 1, fret 0, E, degree 5")
  fireEvent.keyDown(first, { key: "ArrowDown" })
  expect(document.activeElement).toBe(button("String 1, fret 3, G, degree ♭7"))
  fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft" })
  expect(document.activeElement).toBe(button("String 2, fret 3, D, degree 4"))
})

test("recovers from blocked audio and releases the context", async () => {
  vi.useFakeTimers()
  const startup = Promise.withResolvers<void>()
  const resume = vi
    .fn(() => Promise.resolve())
    .mockImplementationOnce(() => new Promise(() => {}))
    .mockReturnValue(startup.promise)
  const close = vi.fn()
  const tone = {
    frequency: { value: 0 },
    start: vi.fn(),
    stop: vi.fn(),
    connect: vi.fn().mockReturnThis(),
    onended: () => {},
  }
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0
      resume = resume
      close = close
      createOscillator() {
        return tone
      }
      createGain() {
        return {
          gain: {
            setValueAtTime: vi.fn(),
            linearRampToValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
        }
      }
    }
  )
  const { unmount } = render(<Client messages={m} />)
  const a = button("String 6, fret 5, A, degree 1")
  fireEvent.click(a)
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000)
  })
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  const e = button("String 1, fret 0, E, degree 5")
  await act(async () => {
    fireEvent.click(e)
    fireEvent.click(a)
    startup.resolve()
  })
  expect(tone.start).toHaveBeenCalledTimes(1)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(tone.frequency.value).toBe(110)
  expect(a.dataset.playing).toBe("true")
  act(() => tone.onended())
  expect(a.dataset.playing).toBe("false")
  unmount()
  expect(close).toHaveBeenCalledTimes(2)
})
