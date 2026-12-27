import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { card, initial, normalize, restore, score } from "./core/score"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("uses the standard points table and distinguishes a pickup from a pending hole", () => {
  const c = card(9)
  ;["7", "5", "4", "3", "2", "1", "1", "0", ""].forEach((gross, i) => {
    c.holes[i]!.gross = gross
  })
  c.holes[6]!.par = 5
  const r = score(c)
  expect(r.rows.map((row) => row.points)).toEqual([
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    0,
    undefined,
  ])
  expect(r.played).toBe(8)
  expect(r.total).toBe(21)
})
test("allocates each stroke to low ranks or gives it back on high ranks", () => {
  for (const size of [9, 18] as const) {
    const c = card(size, true)
    expect(score(c).rows[0]).toMatchObject({ strokes: 2, net: 4, points: 2 })
    for (let h = 0; h < 100; h++) {
      c.handicap = String(h)
      for (const plus of [true, false]) {
        c.plus = plus
        const expected = Array<number>(size).fill(0)
        for (let j = 0; j < h; j++)
          expected[plus ? size - 1 - (j % size) : j % size]! += plus ? -1 : 1
        score(c).rows.forEach(({ strokes }, i) =>
          expect(strokes === expected[Number(c.holes[i]!.index) - 1]).toBe(true)
        )
      }
    }
  }
})
test("validates only needed indexes and never reports a misleading total", () => {
  const c = card(9)
  c.handicap = "1"
  c.holes[0]!.gross = "4"
  for (const index of ["", "0", "10", "x"]) {
    c.holes[0]!.index = index
    expect(score(c)).toMatchObject({ total: undefined, indexError: true })
  }
  c.holes[0]!.index = "1"
  c.holes[1]!.index = "01"
  expect(score(c).indexError).toBe(true)
  c.handicap = "9"
  expect(score(c).total).toBe(3)
  expect(normalize(" １２٣۴๕६ ")).toBe("123456")
})
test("edits, copies, undoes and restores separate cards", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} />)
  click(m.nine)
  click(m.example)
  click(m.clear)
  expect(screen.getByText(m.clear).closest("button")!.disabled).toBe(true)
  click(m.clear)
  click(m.nine)
  click(m.undo)
  click(m.reset)
  expect(screen.getByText(m.reset).closest("button")!.disabled).toBe(true)
  click(m.reset)
  click(m.example)
  click(m.eighteen)
  click(m.example)
  click(m.undo)
  click(m.nine)
  click(m.undo)
  fireEvent.focus(screen.getByLabelText(m.handicap))
  change(m.handicap, "+2")
  expect(screen.getByRole("alert").textContent).toBe(m.handicapError)
  change(m.handicap, "9")
  expect(screen.getByText("H · " + m.strokes)).toBeDefined()
  change(m.handicap, "2")
  fireEvent.click(screen.getByLabelText(m.plus))
  change("Hole 1 · Par", "5")
  change("Hole 1 · Stroke index", "09")
  change("Hole 6 · Stroke index", "")
  change("Hole 1 · Gross score", "100")
  expect(screen.getByText(m.scoreError)).toBeDefined()
  change("Hole 1 · Gross score", "4")
  fireEvent.focus(screen.getByLabelText("Hole 1 · Gross score"))
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Picked up"))
  )
  click(m.eighteen)
  change("Hole 1 · Gross score", "3")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("1\t4\t3\t3\t3")
    )
  )
  change(m.handicap, "1")
  expect(screen.getByText(m.indexError.replace("{max}", "18"))).toBeDefined()
  cleanup()
  render(<Calculator messages={m} />)
  click(m.nine)
  expect(screen.getByLabelText(m.plus)).toHaveProperty("checked", true)
})
test("rejects malformed cards and works with session storage blocked", () => {
  expect(restore(JSON.stringify(initial))).toEqual(initial)
  expect(restore('{"size":9}')).toBe(initial)
  expect(
    restore(JSON.stringify({ ...initial, 18: { ...card(18), holes: [] } }))
  ).toBe(initial)
  vi.stubGlobal("sessionStorage", {})
  render(<Calculator messages={m} />)
  click(m.example)
  expect(screen.getByText(m.noStorage)).toBeDefined()
})
