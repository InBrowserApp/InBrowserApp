import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { calculate } from "./core/pitch"
import m from "./messages/en.json"
afterEach(cleanup)

test("matches scientific pitch notation including enharmonic octave boundaries", () => {
  for (const [note, number] of [
    ["C−1", 0],
    ["G9", 127],
    ["b#3", 60],
    ["Cb4", 59],
    ["F♯4", 66],
    ["G♭4", 66],
    ["Bb5", 82],
    ["A4", 69],
  ] as const) {
    const { result } = calculate("note", note, "440", "en")
    expect(result?.midi).toBe(number)
    expect(result?.cents).toBe(0)
  }
  expect(calculate("midi", "60", "440", "en").result?.target).toBeCloseTo(
    261.6255653,
    6
  )
  expect(calculate("note", "Gb4", "440", "en").result?.label).toBe("F♯4 / G♭4")
})

test("finds the nearest note in log space and respects local decimal syntax", () => {
  expect(calculate("hz", "445 Hz", "440", "en").result?.cents).toBe(19.56)
  expect(calculate("hz", "440,5", "440.5", "de").result?.cents).toBe(0)
  expect(calculate("hz", "445.5 Hz", "445,5", "de").result?.cents).toBe(0)
  expect(calculate("hz", "261.626", "440", "fr").result?.note).toBe("C4")
  expect(calculate("hz", "044.000", "440", "de").error).toBe("hzError")
  expect(calculate("hz", "1.000", "440", "de").error).toBe("hzError")
  const halfway = 440 * 2 ** (1 / 24)
  for (const sign of [-1, 1]) {
    expect(
      calculate("hz", String(halfway + sign * 1e-6), "440", "en").result?.midi
    ).toBe(sign === -1 ? 69 : 70)
  }
  for (const a4 of ["400", "432", "440", "480"]) {
    for (let i = 0; i <= 127; i++) {
      const result = calculate("midi", String(i), a4, "en").result!
      expect(
        calculate("hz", String(result.target), a4, "en").result?.midi
      ).toBe(i)
      expect(calculate("note", result.note, a4, "en").result?.midi).toBe(i)
    }
  }
})

test("rejects unsupported notes and readings", () => {
  for (const note of ["H4", "G#9", "C-2", "C#", "A 4"])
    expect(calculate("note", note, "440", "en").error).toBe("noteError")
  for (const hz of ["0", "-2", "5", "18000", "xx", "1".repeat(33), "4e2"])
    expect(calculate("hz", hz, "440", "en").error).toBe("hzError")
  for (const midi of ["0.5", "-1", "128"])
    expect(calculate("midi", midi, "440", "en").error).toBe("midiError")
})
test("keeps the source fixed when tuning changes and clears stale values on errors", () => {
  render(<Calculator lang="en" messages={m} />)
  const [note, midi, hz, ref] = screen.getAllByRole(
    "textbox"
  ) as HTMLInputElement[]
  function edit(el: HTMLInputElement, value: string) {
    fireEvent.change(el, { target: { value } })
  }
  function click(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  expect(midi!.value).toBe("60")
  edit(midi!, "69")
  expect(note!.value).toBe("A4")
  edit(ref!, "442")
  expect(hz!.value).toBe("442")
  edit(hz!, "440")
  screen.getByText(m.low)
  edit(ref!, "432")
  screen.getByText(m.high)
  expect(hz!.value).toBe("440")
  edit(ref!, "481")
  screen.getByText(m.refError)
  expect(note!.value).toBe("")
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("+19.56")
  edit(note!, "x")
  screen.getByText(m.noteError)
  expect(hz!.value).toBe("")
  edit(note!, "Ab4")
  screen.getByText("G♯4 / A♭4")
})
test("keeps scientific notation readable in a right-to-left interface", () => {
  render(<Calculator lang="he" messages={m} />)
  expect(screen.getByText("261.625565 Hz").dir).toBe("ltr")
})
